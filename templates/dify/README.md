# Sigpik Dify Agent Template (Free MCP Tier)

Import [`sigpik-ai-competitor-intelligence-agent.yml`](./sigpik-ai-competitor-intelligence-agent.yml) into **Dify** (v1.6+ with native MCP Server support, or via Dify's MCP plugin) and connect it to Sigpik's Remote MCP server (`100 free calls/month`).

## Setup Steps

1. **Get a Free Sigpik API Key:** Sign in at [https://sigpik.com/developers](https://sigpik.com/developers) and create a key (`spk_live_...`).
2. **Import DSL into Dify:**
   - Open **Dify Studio → Create App → Import DSL File** and upload `sigpik-ai-competitor-intelligence-agent.yml`.
3. **Add Sigpik as an MCP Server in Dify:**
   - Go to **Tools → MCP → Add MCP Server (HTTP Streamable)**:
     - **Server Name:** `sigpik`
     - **Server URL:** `https://sigpik.com/api/mcp`
     - **Headers / Auth:**
       ```json
       {
         "Authorization": "Bearer spk_live_YOUR_API_KEY"
       }
       ```
4. **Enable Sigpik Tools in the Agent App:**
   - Select the free-tier tools you want the agent to use (`search_products`, `get_product_overview`, `compare_products`, `list_market_categories`, `rank_ai_products`, `list_market_signals`, `list_product_signals`, `list_outreach_channels`, `manage_watchlist`, `get_account_quota`).
5. **Run & Publish:** Test with `"Analyze cursor.com traffic, acquisition channels, and recent signals"`.
