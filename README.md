# Sigpik Remote MCP Server & Workflow Templates

[![MCP Endpoint](https://img.shields.io/badge/MCP-Streamable%20HTTP-blue)](https://sigpik.com/api/mcp)
[![Free Tier](https://img.shields.io/badge/Free%20Tier-100%20calls%2Fmo-green)](https://sigpik.com/developers)
[![OAuth 2.1](https://img.shields.io/badge/Auth-OAuth%202.1%20%7C%20API%20Key-orange)](https://sigpik.com/.well-known/oauth-protected-resource)
[![Sigpik MCP connector](https://glama.ai/mcp/connectors/com.sigpik/sigpik/badges/score.svg)](https://glama.ai/mcp/connectors/com.sigpik/sigpik)
[![Sigpik MCP server](https://glama.ai/mcp/servers/ningshenlo/sigpik-mcp/badges/score.svg)](https://glama.ai/mcp/servers/ningshenlo/sigpik-mcp)

**[Sigpik](https://sigpik.com)** is an AI SaaS market intelligence & competitive research platform. Connect your AI agents and automation workflows directly to Sigpik's **Remote MCP Server** (`https://sigpik.com/api/mcp`) to track monthly website traffic, growth drivers, acquisition channel splits, competitor signals, market rankings, and human-verified outreach/backlink channels.

> **Free Tier Included (No Credit Card Required):**
> - **100 counted MCP calls / month** on any free Sigpik account (`mcp:tools` scope).
> - **0-call utility tools** (`get_account_quota`, `list_market_categories`, `manage_watchlist`, `list_my_research_jobs`) do **not** consume your monthly call allowance.
> - **Failed calls are not counted** — validation errors and `NOT_FOUND` responses never deduct from your quota.

---

## Endpoint & Authentication

- **Remote MCP URL (Streamable HTTP):** `https://sigpik.com/api/mcp`
- **OAuth 2.1 Protected Resource Metadata:** `https://sigpik.com/.well-known/oauth-protected-resource`
- **Developer Docs & API Keys:** [https://sigpik.com/developers](https://sigpik.com/developers)

Sigpik supports **two** authentication methods:

1. **OAuth 2.1 (Recommended for Claude.ai, Cursor, ChatGPT Connectors):** Just add `https://sigpik.com/api/mcp` and sign in via browser when prompted.
2. **Bearer API Key (`spk_live_...`):** Create a free key in your [Sigpik Developer Dashboard](https://sigpik.com/developers) and pass `Authorization: Bearer spk_live_YOUR_KEY` (ideal for n8n, Dify, Make, CI, and CLI agents).

---

## Quick Start for MCP Clients

### Claude Desktop / Claude.ai (Custom Connector via OAuth 2.1)
Add `https://sigpik.com/api/mcp` as a remote MCP server / custom connector and complete the OAuth 2.1 sign-in prompt.

### Claude Code
```bash
claude mcp add --transport http sigpik https://sigpik.com/api/mcp
```
*(Or with a static API key header:)*
```bash
claude mcp add --transport http sigpik https://sigpik.com/api/mcp \
  --header "Authorization: Bearer spk_live_YOUR_API_KEY"
```

### Cursor / Windsurf / `.mcp.json` (Remote HTTP)
```json
{
  "mcpServers": {
    "sigpik": {
      "type": "http",
      "url": "https://sigpik.com/api/mcp",
      "headers": {
        "Authorization": "Bearer spk_live_YOUR_API_KEY"
      }
    }
  }
}
```

### Claude Desktop / Cline / Any Stdio Client (`npx`)
For clients that expect a local `stdio` command, use the zero-dependency `sigpik-mcp` bridge:
```json
{
  "mcpServers": {
    "sigpik": {
      "command": "npx",
      "args": ["-y", "sigpik-mcp"],
      "env": {
        "SIGPIK_API_KEY": "spk_live_YOUR_API_KEY"
      }
    }
  }
}
```
*(Or run directly from GitHub without waiting for npm cache: `npx -y github:ningshenlo/sigpik-mcp`.)*

---

## Available Tools (Free-Tier Friendly)

### Free Utility Tools (0 monthly calls)
| Tool | Description |
| :--- | :--- |
| `get_account_quota` | Check your plan, scopes, remaining monthly MCP calls, and Research Credits. |
| `list_market_categories` | Browse Sigpik's primary AI market taxonomy tree (slugs, hierarchy, product counts). |
| `manage_watchlist` | List, add, or remove competitors on your watchlist (Free supports 3 slots). |
| `list_my_research_jobs` | Inspect and resume async promotion or backlink research tasks. |

### Free-Tier Research & Intelligence Tools (1 counted call on success)
| Tool | What You Get on the Free Tier |
| :--- | :--- |
| `search_products` | Semantic & keyword search across AI products with category/API/MCP filters & latest monthly traffic. |
| `get_product_overview` | Product snapshot by domain or slug: positioning, MoM traffic, Domain Rating, acquisition channel mix, top countries, and peers. |
| `compare_products` | Side-by-side matrix of competitors (Free: up to 2 targets; Starter+: up to 5 targets). |
| `get_category_market_summary` | Category-level market size, MoM growth, breadth, concentration, leaders, and fastest breakouts. |
| `rank_ai_products` | Rank AI products by growth, traffic, DR movement, search mix, or AI referrals (Free: Top 30 preview). |
| `list_market_signals` | Browse market-wide verified signals (traffic breakouts, sitemap expansions, ranking shifts). |
| `list_product_signals` | Inspect recent verified signals for a specific product domain or slug. |
| `get_signal_evidence` | Drill into proof packs behind a `signal_key` (sitemap URL diffs, keyword breakouts, denoised backlinks). |
| `get_watchlist_brief` | Summarize recent movements across all products on your watchlist. |
| `list_outreach_channels` | Browse verified submission directories, launch platforms, communities, and media outlets (Free: top 5 preview). |

*(Advanced paid/credit tools such as `get_product_evidence_pack` external collection, `list_product_keywords`, `start_promotion_investigation`, and `start_backlink_research` are also available for Starter/Pro/Enterprise or Research Credit users.)*

---

## Built-in Prompts, Resources & Agent Skills

- **MCP Prompts (8):** `competitor_growth_teardown`, `paid_acquisition_audit`, `seo_and_backlink_playbook`, `watchlist_weekly_brief`, `market_entry_advisor`, `indie_opportunity_hunter`, `competitor_battlecard`, `geo_expansion_scout`
- **MCP Resources (4):** `sigpik://reports/catalog`, `sigpik://reports/{locale}/{slug}`, `sigpik://taxonomy/categories`, `sigpik://guides/growth-teardown`
- **Published Agent Skills (`SKILL.md`):**
  - `https://sigpik.com/skills/sigpik-growth-teardown/SKILL.md`
  - `https://sigpik.com/skills/sigpik-market-entry-advisor/SKILL.md`
  - `https://sigpik.com/skills/sigpik-indie-opportunity-hunter/SKILL.md`
  - `https://sigpik.com/skills/sigpik-competitor-battlecard/SKILL.md`
  - `https://sigpik.com/skills/sigpik-geo-expansion-scout/SKILL.md`
  - `https://sigpik.com/skills/sigpik-weekly-radar/SKILL.md`

---

## Ready-to-Import Workflow Templates (Free-Tier Compatible)

All templates in [`templates/`](./templates/) are pre-configured to work out of the box with Sigpik's **100 free monthly MCP calls** and contain **zero hardcoded keys**.

### 1. n8n Templates ([`templates/n8n/`](./templates/n8n/))
Uses n8n's native **MCP Client Tool** (`@n8n/n8n-nodes-langchain.mcpClientTool`, HTTP Streamable transport):
1. **[AI Competitor Teardown Agent](./templates/n8n/sigpik-ai-competitor-teardown-agent.json)** — Form trigger → AI Agent pulls traffic, channel mix, signals, and optional 2-way comparison → outputs an evidence-cited Markdown teardown.
2. **[Weekly AI Market Movers Digest](./templates/n8n/sigpik-weekly-ai-market-movers-digest.json)** — Weekly schedule → pulls category summary, Top 30 movers, market signals & watchlist brief → generates a Slack/email-ready weekly digest.
3. **[Launch & Outreach Channel Finder](./templates/n8n/sigpik-outreach-channel-finder.json)** — Interactive AI chat agent that inspects your product/competitor and surfaces high-fit submission directories & launch channels while managing your 3-slot free watchlist.

### 2. Dify Template ([`templates/dify/`](./templates/dify/))
- **[AI Competitor Intelligence Agent DSL](./templates/dify/sigpik-ai-competitor-intelligence-agent.yml)** + [Setup Guide](./templates/dify/README.md) — Importable Dify Agent app connected to `https://sigpik.com/api/mcp`.

### 3. Make.com Blueprint ([`templates/make/`](./templates/make/))
- **[Weekly AI Movers & Signal Digest Blueprint](./templates/make/sigpik-weekly-ai-movers-blueprint.json)** + [Setup Guide](./templates/make/README.md) — Calls Sigpik MCP Streamable HTTP JSON-RPC endpoints (`rank_ai_products` + `list_market_signals`) and formats a weekly briefing.

---

## Links

- Website: [https://sigpik.com](https://sigpik.com)
- Developer Portal & Free API Key: [https://sigpik.com/developers](https://sigpik.com/developers)
- Market & Teardown Reports: [https://sigpik.com/reports](https://sigpik.com/reports)
- License: [MIT](./LICENSE)
