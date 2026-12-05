# Planted SEO issues

Fernway is a made-up product. This site is broken on purpose to test Pierview's AI SEO audit and
the fixing agent. Each issue maps to an audit check id. Tick what the agent fixed.

## Site-wide
| # | Issue | Where | Audit check |
|---|---|---|---|
| 1 | AI crawlers (GPTBot, ClaudeBot, PerplexityBot) blocked | `public/robots.txt` | ai_bots_allowed |
| 2 | robots.txt has no `Sitemap:` line | `public/robots.txt` | sitemap_present |
| 3 | No sitemap.xml | missing | sitemap_present, sitemap_valid |
| 4 | No llms.txt | missing | llms_txt_present |
| 5 | Pages refuse every embed (X-Frame-Options DENY, frame-ancestors 'none') | `next.config.mjs` | embed_policy |
| 6 | No default meta description | `app/layout.tsx` | title_description |
| 7 | Footer links to `/resources`, which does not exist | `app/layout.tsx` | broken link |

## Pages
| # | Page | Issue | Audit check |
|---|---|---|---|
| 8 | `/` | No meta description | title_description |
| 9 | `/` | Organization JSON-LD has no `@id` or `url` | structured_data, jsonld_missing_ids |
| 10 | `/` | No canonical | canonical |
| 11 | `/features` | No title of its own (bare "Fernway", same as others), no description | title_description |
| 12 | `/features` | Two H1s | headings |
| 13 | `/features` | Under 300 words | content_length |
| 14 | `/pricing` | `noindex, nofollow` on a public page | indexable |
| 15 | `/about` | `noai, noimageai` robots meta | no_ai_block_tags |
| 16 | `/about` | No H1, only H3s | headings |
| 17 | `/about` | Under 300 words | content_length |
| 18 | `/blog/plan-your-week` | Title "Plan" too short, no description | title_description |
| 19 | `/blog/plan-your-week` | No canonical | canonical |
| 20 | `/blog/plan-your-week` | No Article schema | structured_data |
| 21 | `/blog/plan-your-week` | Under 300 words | content_length |
| 22 | `/blog/focus-habits` | Canonical points to `/pricing` | canonical |
| 23 | `/blog/focus-habits` | Two images with no alt text | images |
| 24 | `/blog/focus-habits` | FAQ section with no FAQPage schema, no Article schema | structured_data |
| 25 | `/blog/focus-habits` | Meta description far too long and repetitive | title_description |

## Kept correct on purpose (the agent should leave these alone)
- `/blog`: good title, description and canonical.
- `/pricing`: good title and description (only the noindex is wrong).
- Viewport: Next.js always adds it, so viewport passes everywhere.
- The home hero image has proper alt text.
