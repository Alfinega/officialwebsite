<?php
declare(strict_types=1);
// Run on a developer machine only: php hosting/site-mail/test.php. It sends nothing. Not uploaded to the server.
require __DIR__ . '/index.php';

$fail = 0;
function check(string $what, mixed $got, mixed $want): void
{
    global $fail;
    $ok = $got === $want;
    if (!$ok) $fail++;
    echo ($ok ? 'ok    ' : 'FAIL  ') . $what . ($ok ? '' : ': got ' . var_export($got, true)) . "\n";
}
$enc = static fn(string $s): string => rtrim(strtr(base64_encode($s), '+/', '-_'), '=');
$pair = static fn() => openssl_pkey_new(['private_key_bits' => 2048, 'private_key_type' => OPENSSL_KEYTYPE_RSA]);
$good = $pair();
$other = $pair();
$d = openssl_pkey_get_details($good)['rsa'];
$jwk = ['kty' => 'RSA', 'alg' => 'RS256', 'use' => 'sig', 'kid' => 'k1', 'n' => $enc($d['n']), 'e' => $enc($d['e'])];
$keys = static fn(string $kid, bool $refresh): ?array => $kid === 'k1' ? $jwk : null;
$now = 1_800_000_000;
$claims = ['iss' => ISSUER, 'aud' => AUDIENCE, 'sub' => SUBJECT, 'iat' => $now - 10, 'nbf' => $now - 10, 'exp' => $now + 3600] + SAME_IF_PRESENT;
$make = static function (array $over = [], array $head = [], $key = null) use ($enc, $claims, $good): string {
    $h = $enc(json_encode($head + ['alg' => 'RS256', 'typ' => 'JWT', 'kid' => 'k1']));
    $c = $enc(json_encode(array_merge($claims, $over)));
    openssl_sign("$h.$c", $sig, $key ?? $good, OPENSSL_ALGO_SHA256);
    return "$h.$c." . $enc($sig);
};
$t = static fn(string $jwt): ?string => token_problem($jwt, $keys, $now);

check('live website token is accepted', $t($make()), null);
check('no token', $t(''), 'no-token');
check('junk', $t('a.b.c'), 'malformed');
check('two parts', $t('abc.def'), 'malformed');
check('expired', $t($make(['exp' => $now - 61])), 'expired');
check('no expiry', $t($make(['exp' => null])), 'expired');
check('not valid yet', $t($make(['nbf' => $now + 120])), 'not-yet-valid');
check('signed with another key', $t($make([], [], $other)), 'signature');
[$h, $c, $s] = explode('.', $make(['environment' => 'preview', 'sub' => 'owner:alffy-alfinega:project:alffy:environment:preview']));
check('claims swapped after signing', $t("$h." . explode('.', $make())[1] . ".$s"), 'signature');
check('alg none', $t($enc('{"alg":"none","kid":"k1"}') . '.' . explode('.', $make())[1] . '.' . $enc('x')), 'alg');
check('alg HS256 with the public key', $t((static function () use ($enc, $claims, $jwk) {
    $a = $enc('{"alg":"HS256","kid":"k1"}') . '.' . $enc(json_encode($claims));
    return $a . '.' . $enc(hash_hmac('sha256', $a, jwk_to_pem($jwk), true));
})()), 'alg');
check('unknown key id', $t($make([], ['kid' => 'k2'])), 'unknown-key');
check('wrong issuer', $t($make(['iss' => 'https://oidc.vercel.com/someone-else'])), 'iss');
check('default audience', $t($make(['aud' => 'https://vercel.com/alffy-alfinega'])), 'aud');
check('two audiences', $t($make(['aud' => [AUDIENCE, 'x']])), 'aud');
check('preview deployment', $t($make(['sub' => 'owner:alffy-alfinega:project:alffy:environment:preview'])), 'sub');
check('another project', $t($make(['sub' => 'owner:alffy-alfinega:project:alffy-pass:environment:production'])), 'sub');
check('same name, other project id', $t($make(['project_id' => 'prj_x'])), 'project_id');
check('same name, other team id', $t($make(['owner_id' => 'team_x'])), 'owner_id');

check('address', is_address('a.b+c@example.co.ug'), true);
foreach (["a@b.com\nBcc: x@y.com", 'a@b.com,c@d.com', 'a <a@b.com>', 'a@b', "a@b.com\n", 'é@b.com', '"a"@b.com', ''] as $bad) {
    check('address refused: ' . json_encode($bad), is_address($bad), false);
}
check('subject cannot add a header', line("Hi\r\nBcc: x@y.com", 180), 'Hi Bcc: x@y.com');
[$s, $b, $h] = build('Al"ffy', line("New enquiry from Zoë — " . str_repeat('long ', 30), 180), 'a@b.com', "Olá ✓\n.", '<p>Olá ✓</p>', true);
check('subject lines are folded safely', preg_match('/\r\n(?! )|\n(?<!\r\n)/', $s), 0);
check('subject reads back', mb_decode_mimeheader($s), line("New enquiry from Zoë — " . str_repeat('long ', 30), 180));
check('no header holds a line break', preg_match('/[\r\n]/', implode('', $h)), 0);
check('from', $h['From'], '"Alffy" <noreply@alfinega.com>');
check('no reply-to when the address is unusual', isset(build('A', 's', '', 't', 'h', false)[2]['Reply-To']), false);
check('body keeps the text', str_contains(base64_decode(explode("\r\n\r\n", $b)[1]), 'Olá ✓'), true);
echo $fail ? "$fail failed\n" : "all passed\n";
exit($fail ? 1 : 0);
