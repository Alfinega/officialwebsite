import { NextResponse } from 'next/server'
import { SITE } from '@/lib/site'

// IndexNow key — not a secret; the protocol requires it to be publicly readable at
// https://alffy.alfinega.com/<key>.txt. The trigger secret below IS secret: set
// INDEXNOW_TRIGGER_SECRET in Vercel and as a GitHub Actions secret of the same name.
// When it is set, only requests carrying it can trigger a ping (CHG-2026-12-11-08).
const DEFAULT_KEY = '20cd4f3aa8bd66f6002630d96601bb46'

export async function POST(req: Request) {
  const secret = process.env.INDEXNOW_TRIGGER_SECRET
  if (secret && req.headers.get('x-indexnow-secret') !== secret) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }
  const key = process.env.INDEXNOW_KEY || DEFAULT_KEY
  const host = new URL(SITE.url).host
  // Read the live sitemap so every page and blog post is submitted, with no list to keep in sync
  let urlList: string[] = []
  try {
    const xml = await (await fetch(`${SITE.url}/sitemap.xml`, { cache: 'no-store' })).text()
    urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]).slice(0, 10000)
  } catch { /* fall through */ }
  if (urlList.length === 0) return NextResponse.json({ error: 'Could not read sitemap.xml' }, { status: 502 })

  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host, key, keyLocation: `${SITE.url}/${key}.txt`, urlList }),
    })
    if (!res.ok) {
      console.error('IndexNow error', res.status, await res.text().catch(() => ''))
      return NextResponse.json({ error: `IndexNow returned HTTP ${res.status}` }, { status: 502 })
    }
    return NextResponse.json({ success: true, status: res.status, submitted: urlList.length })
  } catch (err) {
    console.error('IndexNow request failed', err)
    return NextResponse.json({ error: 'IndexNow request failed' }, { status: 500 })
  }
}
