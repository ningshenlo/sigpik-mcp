# Installing Sigpik MCP (`sigpik-mcp`)

This guide lets AI coding agents (Cline, Claude Code, Cursor, Windsurf) install and configure **Sigpik MCP** in one step.

## Option 1: Remote Streamable HTTP (Recommended — OAuth 2.1 or API Key)

Add to your MCP configuration (`mcpServers`):

```json
{
  "mcpServers": {
    "sigpik": {
      "type": "http",
      "url": "https://sigpik.com/api/mcp",
      "headers": {
        "Authorization": "Bearer ${SIGPIK_API_KEY}"
      }
    }
  }
}
```

## Option 2: Local Stdio Bridge (`npx`)

No build step required (Node.js 18+):

```json
{
  "mcpServers": {
    "sigpik": {
      "command": "npx",
      "args": ["-y", "github:ningshenlo/sigpik-mcp"],
      "env": {
        "SIGPIK_API_KEY": "${SIGPIK_API_KEY}"
      }
    }
  }
}
```

*(Once published on npm, `npx -y sigpik-mcp` works identically.)*

## Free API Key

1. Sign up free (no credit card required) at https://sigpik.com/developers.
2. Create an API key (`spk_live_...`) with the `mcp:tools` scope.
3. Free tier includes **100 counted MCP calls / month** (`get_account_quota`, `list_market_categories`, and `manage_watchlist` cost **0 calls**; failed calls are not counted).
