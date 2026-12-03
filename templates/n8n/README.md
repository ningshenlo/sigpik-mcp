# Sigpik n8n Workflow Templates

Three ready-to-import n8n workflows using n8n's official **MCP Client Tool** (`@n8n/n8n-nodes-langchain.mcpClientTool`) over **HTTP Streamable** transport against `https://sigpik.com/api/mcp`.

All three workflows are designed specifically for **Sigpik's Free Tier (100 counted MCP calls / month)**:

| Template | Trigger | MCP Tools Used | Est. Free Calls / Run |
| :--- | :--- | :--- | :--- |
| [`sigpik-ai-competitor-teardown-agent.json`](./sigpik-ai-competitor-teardown-agent.json) | Form Trigger | `search_products`, `get_product_overview`, `compare_products`, `list_product_signals`, `list_market_categories` | 2–4 calls |
| [`sigpik-weekly-ai-market-movers-digest.json`](./sigpik-weekly-ai-market-movers-digest.json) | Weekly Schedule | `list_market_categories`, `get_category_market_summary`, `rank_ai_products`, `list_market_signals`, `get_watchlist_brief`, `get_account_quota` | 3–5 calls |
| [`sigpik-outreach-channel-finder.json`](./sigpik-outreach-channel-finder.json) | Chat Trigger | `list_outreach_channels`, `search_products`, `get_product_overview`, `list_product_signals`, `manage_watchlist`, `get_account_quota` | 1–3 calls/turn (`manage_watchlist` & `get_account_quota` cost 0) |

## Quick Import Steps

1. Sign up free at [https://sigpik.com](https://sigpik.com) and create a free API key (`spk_live_...`) at [https://sigpik.com/developers](https://sigpik.com/developers).
2. In n8n, open a new workflow → **`...` menu → Import from File** (or paste the JSON).
3. Click **Sigpik MCP Client** → **Credential to connect with** → create a **Bearer Auth** credential using your `spk_live_...` key.
4. Click **OpenAI Chat Model** → select your LLM credential (or swap for Anthropic/Gemini/Ollama chat model).
5. Run the workflow!
