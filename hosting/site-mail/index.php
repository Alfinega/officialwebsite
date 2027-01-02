<?php
declare(strict_types=1);
/**
 * Mail sender for the forms on alffy.alfinega.com. CHG-2027-01-02-03, DEC-030.
 *
 * Runs on the company hosting at https://api.alfinega.com/site-mail/index.php. It holds no password or key:
 * each request must carry a short-lived token that Vercel signs for the live website only, and mail leaves
 * through the server's own mail program.
 *
 * - Team mail can only go to TEAM_TO. The one other recipient is the visitor who filled in the form.
 * - Nothing from an enquiry is stored or logged. The folder keeps Vercel's public keys, hourly counters and
 *   a short log of reasons; .htaccess keeps all three off the web.
 * - It answers 200 only when the mail program has accepted the team mail.
 */

const ISSUER = 'https://oidc.vercel.com/alffy-alfinega';
const JWKS_URL = ISSUER . '/.well-known/jwks';
const AUDIENCE = 'https://api.alfinega.com/site-mail';
const SUBJECT = 'owner:alffy-alfinega:project:alffy:environment:production';
// Names can be reused after a project is deleted; these ids cannot.
const SAME_IF_PRESENT = [
    'owner_id' => 'team_jwTPFdcHvCUSm3qb3cJ5NliE',
    'project_id' => 'prj_ynC8Anzr6tv5B9AQOdtzviiARuFh',
    'environment' => 'production',
];
const LEEWAY = 60;

const FROM = 'noreply@alfinega.com';
const TEAM_TO = 'contact@alfinega.com';
const TEAM_NAMES = ['contact' => 'Alffy Website', 'audit' => 'Alffy Website', 'newsletter' => 'Alffy Newsletter'];
const REPLY_NAME = 'Alffy (Alfinega)';

const MAX_BODY = 200_000;
const MAX_PART = 90_000;
const TEAM_PER_HOUR = 120;
const REPLIES_PER_HOUR = 60;

// ── Token ───────────────────────────────────────────────────────────────────────────────────────────────

function b64url(string $s): string|false
{
    if ($s === '' || preg_match('/[^A-Za-z0-9_-]/', $s)) return false;
    return base64_decode(strtr($s, '-_', '+/') . str_repeat('=', (4 - strlen($s) % 4) % 4), true);
}

/** RSA public key (JWK) → PEM, so that OpenSSL can read it. */
function jwk_to_pem(array $jwk): ?string
{
    $n = b64url((string)($jwk['n'] ?? ''));
    $e = b64url((string)($jwk['e'] ?? ''));
    if ($n === false || $e === false || strlen($n) < 256) return null;
    $der = static function (int $tag, string $v): string {
        $l = strlen($v);
        $len = $l < 128 ? chr($l) : (static function (string $b): string { return chr(0x80 | strlen($b)) . $b; })(ltrim(pack('N', $l), "\0"));
        return chr($tag) . $len . $v;
    };
    $int = static fn(string $b): string => $der(0x02, (ord($b[0]) & 0x80) ? "\0" . $b : $b);
    $rsa = $der(0x30, $int($n) . $int($e));
    $alg = $der(0x30, "\x06\x09\x2a\x86\x48\x86\xf7\x0d\x01\x01\x01\x05\x00");
    return "-----BEGIN PUBLIC KEY-----\n" . chunk_split(base64_encode($der(0x30, $alg . $der(0x03, "\0" . $rsa))), 64, "\n") . "-----END PUBLIC KEY-----\n";
}

/**
 * Returns null when the token is good, otherwise a short reason for the log.
 * $getKey(string $kid, bool $refresh): ?array gives the matching public key.
 */
function token_problem(string $jwt, callable $getKey, int $now): ?string
{
    if ($jwt === '') return 'no-token';
    if (strlen($jwt) > 8192) return 'too-long';
    $p = explode('.', $jwt);
    if (count($p) !== 3) return 'malformed';
    [$h64, $c64, $s64] = $p;
    $h = json_decode((string)b64url($h64), true);
    $c = json_decode((string)b64url($c64), true);
    $sig = b64url($s64);
    if (!is_array($h) || !is_array($c) || $sig === false) return 'malformed';
    // The algorithm is fixed here. The token never gets to choose it.
    if (($h['alg'] ?? null) !== 'RS256') return 'alg';
    if (!is_string($h['kid'] ?? null) || $h['kid'] === '') return 'kid';

    // Cheap checks first, so junk never causes a key download.
    if (($c['iss'] ?? null) !== ISSUER) return 'iss';
    if (($c['aud'] ?? null) !== AUDIENCE && ($c['aud'] ?? null) !== [AUDIENCE]) return 'aud';
    if (!is_int($c['exp'] ?? null) || $c['exp'] <= $now - LEEWAY) return 'expired';
    foreach (['nbf', 'iat'] as $k) {
        if (isset($c[$k]) && (!is_int($c[$k]) || $c[$k] > $now + LEEWAY)) return 'not-yet-valid';
    }

    $jwk = $getKey($h['kid'], false) ?? $getKey($h['kid'], true);
    if ($jwk === null) return 'unknown-key';
    if (($jwk['kty'] ?? null) !== 'RSA' || ($jwk['alg'] ?? 'RS256') !== 'RS256' || ($jwk['use'] ?? 'sig') !== 'sig') return 'bad-key';
    $pem = jwk_to_pem($jwk);
    if ($pem === null || openssl_verify("$h64.$c64", $sig, $pem, OPENSSL_ALGO_SHA256) !== 1) return 'signature';

    if (($c['sub'] ?? null) !== SUBJECT) return 'sub';
    foreach (SAME_IF_PRESENT as $k => $want) {
        if (array_key_exists($k, $c) && $c[$k] !== $want) return $k;
    }
    return null;
}

/** Vercel's public keys, kept for an hour. An unknown key id may refresh them, at most once a minute. */
function vercel_key(string $kid, bool $refresh): ?array
{
    $file = __DIR__ . '/.keys.json';
    $age = is_file($file) ? time() - (int)filemtime($file) : PHP_INT_MAX;
    if ($age > 3600 || ($refresh && $age > 60)) {
        $ch = curl_init(JWKS_URL);
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true, CURLOPT_CONNECTTIMEOUT => 4, CURLOPT_TIMEOUT => 8,
            CURLOPT_FOLLOWLOCATION => false, CURLOPT_PROTOCOLS => CURLPROTO_HTTPS,
        ]);
        $raw = curl_exec($ch);
        $ok = curl_getinfo($ch, CURLINFO_RESPONSE_CODE) === 200 && is_string($raw)
            && is_array(json_decode($raw, true)['keys'] ?? null);
        if ($ok) {
            $tmp = $file . '.' . bin2hex(random_bytes(4));
            if (file_put_contents($tmp, $raw) !== false) rename($tmp, $file);
            return find_key($raw, $kid);
        }
        note('keys-download-failed');
        if ($age > 86400) return null; // never rely on keys older than a day
    }
    return find_key((string)@file_get_contents($file), $kid);
}

function find_key(string $raw, string $kid): ?array
{
    foreach (json_decode($raw, true)['keys'] ?? [] as $k) {
        if (is_array($k) && ($k['kid'] ?? null) === $kid) return $k;
    }
    return null;
}

// ── Mail ────────────────────────────────────────────────────────────────────────────────────────────────

/** One header line of plain text: no line breaks or control characters, capped. */
function line(mixed $v, int $max): string
{
    if (!is_string($v) || !mb_check_encoding($v, 'UTF-8')) return '';
    return mb_substr(trim((string)preg_replace('/[\x00-\x1F\x7F]+/', ' ', $v)), 0, $max);
}

function part(mixed $v): ?string
{
    return is_string($v) && $v !== '' && strlen($v) <= MAX_PART && mb_check_encoding($v, 'UTF-8') ? $v : null;
}

/** The same test the website makes, limited to plain ASCII so that it is safe in a mail header. */
function is_address(mixed $v): bool
{
    return is_string($v) && strlen($v) <= 254
        && preg_match('/^[\x21\x23-\x27\x2A\x2B\x2D-\x39\x3D\x3F\x41-\x5A\x5E-\x7E]{1,64}@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+\z/', $v) === 1;
}

/** Headers and body for one message. @return array{0: string, 1: string, 2: array<string,string>} */
function build(string $name, string $subject, string $replyTo, string $text, string $html, bool $auto): array
{
    $b = 'alffy-' . bin2hex(random_bytes(12));
    $headers = [
        'From' => '"' . str_replace(['"', '\\'], '', $name) . '" <' . FROM . '>',
        'Message-ID' => '<' . bin2hex(random_bytes(16)) . '@alfinega.com>',
        'MIME-Version' => '1.0',
        'Content-Type' => 'multipart/alternative; boundary="' . $b . '"',
    ];
    if ($replyTo !== '') $headers['Reply-To'] = $replyTo;
    if ($auto) $headers += ['Auto-Submitted' => 'auto-replied', 'X-Auto-Response-Suppress' => 'All'];
    $body = '';
    foreach (['plain' => $text, 'html' => $html] as $type => $content) {
        $body .= "--$b\r\nContent-Type: text/$type; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
            . chunk_split(base64_encode($content), 76, "\r\n");
    }
    return [mb_encode_mimeheader($subject, 'UTF-8', 'B', "\r\n", 9), $body . "--$b--\r\n", $headers];
}

/** Counts one message against an hourly limit, so a fault or abuse cannot burn the domain's reputation. */
function within_limit(string $name, int $max): bool
{
    $f = @fopen(__DIR__ . "/.count-$name", 'c+');
    if ($f === false || !flock($f, LOCK_EX)) return false;
    [$hour, $n] = array_pad(array_map('intval', explode(' ', (string)stream_get_contents($f))), 2, 0);
    $now = intdiv(time(), 3600);
    $n = $hour === $now ? $n : 0;
    $ok = $n < $max;
    if ($ok) {
        rewind($f);
        ftruncate($f, 0);
        fwrite($f, $now . ' ' . ($n + 1));
    }
    fclose($f);
    return $ok;
}

// ── Request ─────────────────────────────────────────────────────────────────────────────────────────────

/** Logs a reason, never anything from a request. The file stops growing at 256 KB. */
function note(string $reason): void
{
    $f = __DIR__ . '/.reasons.log';
    if (!is_file($f) || filesize($f) < 262144) @file_put_contents($f, gmdate('c') . " $reason\n", FILE_APPEND | LOCK_EX);
}

function answer(int $status, array $data): never
{
    http_response_code($status);
    echo json_encode($data);
    exit;
}

function main(): never
{
    ini_set('display_errors', '0');
    umask(0077);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    header('X-Robots-Tag: noindex');

    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
        header('Allow: POST');
        answer(405, ['ok' => false, 'error' => 'method']);
    }
    $auth = (string)($_SERVER['HTTP_X_SITE_TOKEN'] ?? '');
    $problem = token_problem($auth, vercel_key(...), time());
    if ($problem !== null) {
        if ($problem !== 'no-token') note("refused: $problem");
        answer(401, ['ok' => false, 'error' => 'unauthorized']);
    }

    $raw = (string)file_get_contents('php://input', false, null, 0, MAX_BODY + 1);
    if (strlen($raw) > MAX_BODY) answer(413, ['ok' => false, 'error' => 'too-large']);
    $in = json_decode($raw, true, 8);
    $form = is_array($in) ? ($in['form'] ?? null) : null;
    $visitor = is_array($in) ? ($in['visitor'] ?? null) : null;
    $team = is_array($in) && is_array($in['team'] ?? null) ? $in['team'] : [];
    $subject = line($team['subject'] ?? null, 180);
    $text = part($team['text'] ?? null);
    $html = part($team['html'] ?? null);
    if (!is_string($form) || !isset(TEAM_NAMES[$form]) || $subject === '' || $text === null || $html === null) {
        note('bad-request');
        answer(400, ['ok' => false, 'error' => 'invalid']);
    }

    // An unusual address never costs an enquiry: the team mail still goes, with the address in its text only.
    $known = is_address($visitor);

    if (!within_limit('team', TEAM_PER_HOUR)) {
        note('team-limit');
        answer(429, ['ok' => false, 'error' => 'limit']);
    }
    [$s, $b, $h] = build(TEAM_NAMES[$form], $subject, $known ? $visitor : '', $text, $html, false);
    if (!mail(TEAM_TO, $s, $b, $h, '-f' . FROM)) {
        note('team-mail-not-accepted');
        answer(502, ['ok' => false, 'error' => 'send']);
    }

    $status = 'skipped';
    if ($known && is_array($in['reply'] ?? null)) {
        $subject = line($in['reply']['subject'] ?? null, 180);
        $text = part($in['reply']['text'] ?? null);
        $html = part($in['reply']['html'] ?? null);
        $status = 'failed';
        if ($subject === '' || $text === null || $html === null) note('bad-reply');
        elseif (!within_limit('reply', REPLIES_PER_HOUR)) note('reply-limit');
        else {
            [$s, $b, $h] = build(REPLY_NAME, $subject, TEAM_TO, $text, $html, true);
            if (mail($visitor, $s, $b, $h, '-f' . FROM)) $status = 'sent';
            else note('reply-not-accepted');
        }
    }
    answer(200, ['ok' => true, 'reply' => $status]);
}

if (PHP_SAPI !== 'cli') main();
