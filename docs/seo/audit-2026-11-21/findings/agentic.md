# Agent readiness: cleardisk.app (checked 2026-11-21)
Lighthouse Agentic Browsing: unavailable (PSI HTTP 429 daily quota, no API key; mobile and desktop). No fraction reported.
Agent-UX heuristic (separate from Lighthouse): 100, complete, on /, /pricing, /download. 0 unnamed interactive nodes, 0 unlabelled inputs, no div-onclick widgets. Buy CTAs are real <a href="/buy-now">.
Not measured: mobile-menu hover operability (no hover-only widgets found by heuristic).

## Findings
- HIGH: Cloudflare returns 403 text/plain to UA ClaudeBot and PerplexityBot (server: cloudflare). Googlebot, ChatGPT-User, OAI-SearchBot, Claude-User and a browser UA get 200. robots.txt says Allow, so this contradicts it (probably Cloudflare AI-bot block/managed rule). Fix: decide policy per purpose; in Cloudflare Security > Bots, allow search/user agents you want; training block is a legitimate choice but state it in robots.txt.
- MEDIUM: No Offer/Product/SoftwareApplication JSON-LD; only Organization and ImageObject. Price ($10 one-time, 30-day refund, "no subscription") is in server HTML text, so it is readable without JS. Fix: add SoftwareApplication + Offer (price 10, priceCurrency USD) on /pricing and /buy-now.
- LOW: robots.txt has a single * group, no Content-Signal (draft, Cloudflare CC0 policy; Google ignores it; checked 2026-09-23). Optional.
- LOW (opportunity): /llms.txt 404 (Lighthouse drops audit from fraction; adding one adds a counted pass; Google ignores it). No Markdown (Accept: text/markdown and /index.md both return HTML/404). No /ai-catalog.json, api-catalog, oauth, agent-card, ucp, mcp (all 404). No WebMCP (0 registerTool, no navigator.modelContext; W3C CG draft). None are ranking factors.

## Works
Server-rendered (1561 words without JS), robots.txt 200 with sitemap, real 404s, labelled controls.
## Access policy
Training: ClaudeBot blocked at edge (403); not declared in robots. Search: OAI-SearchBot and Googlebot ok; PerplexityBot 403. User-triggered: ChatGPT-User, Claude-User ok.
