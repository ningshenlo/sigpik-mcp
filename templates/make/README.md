# Sigpik Make.com Scenario Blueprint (Free MCP Tier)

Import [`sigpik-weekly-ai-movers-blueprint.json`](./sigpik-weekly-ai-movers-blueprint.json) into **Make.com** to pull weekly AI product growth rankings and 7-day market signals directly from Sigpik's stateless Streamable HTTP MCP endpoint (`https://sigpik.com/api/mcp`).

## Quota Usage
- Uses **2 counted MCP calls per run** (`rank_ai_products` + `list_market_signals`) — well within Sigpik's **100 free calls/month**.

## Setup Steps

1. Create a free API key (`spk_live_...`) at [https://sigpik.com/developers](https://sigpik.com/developers).
2. In Make.com, create a new Scenario → **`...` (More) → Import Blueprint** → select `sigpik-weekly-ai-movers-blueprint.json`.
3. Replace `YOUR_SIGPIK_API_KEY` in the `Authorization` header of both HTTP modules (`Bearer spk_live_...`).
4. Optional: Append an **OpenAI (ChatGPT)** module + **Slack** / **Gmail** / **Notion** module after **Assemble Weekly Sigpik Digest** to summarize and deliver the briefing automatically.
5. Set the Scenario schedule to **Every Monday at 09:00** and run once to verify!
