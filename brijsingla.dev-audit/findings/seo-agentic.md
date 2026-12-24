# AI Agent Readiness Audit — brijsingla.dev
Checked: 2026-12-24

## Scores

| Signal | Result |
|---|---|
| Lighthouse Agentic Browsing | PSI quota exhausted (HTTP 429) — no fraction available |
| Agent-UX heuristic (accessibility tree) | 100 / 100 (complete) |
| Server-rendered word count (no JS) | 598 words — passes |

## Access Policy (robots.txt — RFC 9309)

All agents fall through to the single `*` group. No named groups.

| Agent token | Vendor | Role | Root allowed |
|---|---|---|---|
| GPTBot | OpenAI | training | yes |
| OAI-SearchBot | OpenAI | search | yes |
| ChatGPT-User | OpenAI | user-triggered | yes (may not apply) |
| ClaudeBot | Anthropic | training | yes |
| Claude-SearchBot | Anthropic | search | yes |
| Claude-User | Anthropic | user-triggered | yes |
| PerplexityBot | Perplexity | search | yes |
| Perplexity-User | Perplexity | user-triggered | yes (generally ignores) |
| Google-Extended | Google | control token | yes |
| Google-Agent | Google | user-triggered | yes (generally ignores) |
| CCBot | Common Crawl | training | yes |

## Findings by Priority

### P0 — Blocking

None. Server renders 598 words without JS; robots.txt returns HTTP 200; 404s are real 404s.

### P1 — High Value Opportunities

**P1-A: No llms.txt (404)**
Standard: llmstxt.org community spec (not a ratified standard). Lighthouse drops the audit from the fraction when the file is absent; publishing a valid one adds a counted pass. For a consultancy whose goal is AI-assistant discovery this is the highest-value single file to add.
Fix: publish `/llms.txt` — see proposal below.

**P1-B: No Content-Signal declaration**
Standard: Cloudflare Content Signals Policy (CC0) + IETF draft; Google states it does not act on it (checked 2026-09-23).
Fix (optional): add `Content-Signal: search=yes, ai-input=yes, ai-train=no` to the `*` group in robots.txt if you want to state a preference.

**P1-C: No Markdown delivery**
Standard: HTTP content negotiation RFC 9110 + community practice; no confirmed consumer agent requests it (checked 2026-09-23).
Fix (optional): expose `/index.md` or respond to `Accept: text/markdown` with a `Vary: Accept` header.

### P2 — Useful When Applicable

**P2-A: No WebMCP tools**
Standard: W3C Community Group draft — not a standard; WebKit opposes, Mozilla neutral (checked 2026-09-23). The site has 0 HTML forms, so no immediate surface to annotate.
Fix (optional): if a contact or enquiry form is added, register an imperative WebMCP tool bound to the same handler.

All `/.well-known` documents (api-catalog RFC 9727, OAuth RFC 9728/8414, agent-card A2A) return 404 — all marked N/A because none of those services operate here.

### P3 — Informational

ARD manifest (`/.well-known/ard.json`) absent — N/A. Only relevant if an MCP server or A2A agent is published. Lighthouse 13.8.0 treats absence as not-applicable (checked 2026-12-12).

## llms.txt Proposal

Publish this file at `https://brijsingla.dev/llms.txt`:

```
# Brij Singla

> Brij Singla is a software engineer and developer consultant specialising in full-stack web applications, AI integrations, and product engineering. Available for freelance and contract projects.

## About
- [Home](https://brijsingla.dev/)

## Work & Projects
- [Projects](https://brijsingla.dev/#projects)

## Writing
- [Blog](https://brijsingla.dev/blog)

## Contact
- [Contact](https://brijsingla.dev/#contact)
```

Requirements: H1 (`#`) must match the site name, `>` summary line is mandatory, all entries must be Markdown links. Do not add instructions or directives — llms.txt content is read by agents as data, not as commands.

## Recommendations Summary

1. Publish `/llms.txt` using the proposal above (P1 — highest impact for AI assistant discovery).
2. Add `Content-Signal` to robots.txt `*` group if you want to state a training preference (P1 — optional, draft standard).
3. Optionally expose `/index.md` for Markdown delivery (P1 — no confirmed consumer yet).
4. No structural changes needed — accessibility tree scores 100/100, server rendering passes, all AI crawlers are allowed.
