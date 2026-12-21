import type { MetadataRoute } from 'next'

/**
 * CHG-2026-12-21-01 — search engines and AI answer engines are welcome (AEO/GEO).
 * Named rules make the intent explicit for crawlers that look for their own user agent.
 * Training-only crawlers are also allowed; remove them from AI_BOTS to opt out of training.
 */
const AI_BOTS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Applebot', 'Applebot-Extended',
  'Bingbot', 'DuckAssistBot', 'meta-externalagent', 'CCBot', 'Amazonbot', 'MistralAI-User',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/'] },
      { userAgent: AI_BOTS, allow: '/', disallow: ['/api/'] },
    ],
    sitemap: 'https://alffy.alfinega.com/sitemap.xml',
    host: 'https://alffy.alfinega.com',
  }
}
