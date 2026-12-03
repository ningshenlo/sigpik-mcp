#!/usr/bin/env node
/**
 * Sigpik Remote MCP Stdio-to-Streamable-HTTP Bridge
 *
 * Bridges local MCP clients (Claude Desktop, Cursor, Cline, Windsurf, VS Code)
 * to Sigpik's hosted Streamable HTTP MCP server at https://sigpik.com/api/mcp.
 *
 * Free tier: 100 counted MCP calls / month (no credit card required).
 * Get an API key at: https://sigpik.com/developers
 */

import readline from 'node:readline';

const VERSION = '0.17.0';
const DEFAULT_ENDPOINT = 'https://sigpik.com/api/mcp';

function parseArgs(argv) {
  let apiKey = process.env.SIGPIK_API_KEY || '';
  let endpoint = process.env.SIGPIK_MCP_URL || DEFAULT_ENDPOINT;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      process.stdout.write(
        [
          `sigpik-mcp v${VERSION} — Remote MCP stdio bridge for Sigpik (https://sigpik.com)`,
          '',
          'Usage:',
          '  SIGPIK_API_KEY=spk_live_... npx -y sigpik-mcp',
          '  npx -y sigpik-mcp --api-key spk_live_...',
          '',
          'Options:',
          '  --api-key <key>   Sigpik API key (falls back to SIGPIK_API_KEY env var)',
          `  --url <endpoint>  Override MCP endpoint (default: ${DEFAULT_ENDPOINT})`,
          '  -v, --version     Show version',
          '  -h, --help        Show this help',
          '',
          'Free Tier: 100 counted calls/month at https://sigpik.com/developers',
        ].join('\n') + '\n',
      );
      process.exit(0);
    }
    if (arg === '--version' || arg === '-v') {
      process.stdout.write(`${VERSION}\n`);
      process.exit(0);
    }
    if (arg === '--api-key' && argv[i + 1]) {
      apiKey = argv[++i];
    } else if (arg.startsWith('--api-key=')) {
      apiKey = arg.slice('--api-key='.length);
    } else if (arg === '--url' && argv[i + 1]) {
      endpoint = argv[++i];
    } else if (arg.startsWith('--url=')) {
      endpoint = arg.slice('--url='.length);
    }
  }

  return { apiKey: apiKey.trim(), endpoint: endpoint.trim() };
}

const { apiKey, endpoint } = parseArgs(process.argv.slice(2));
let sessionId = null;

function writeJsonRpc(payload) {
  if (payload === undefined || payload === null) return;
  const line = typeof payload === 'string' ? payload.trim() : JSON.stringify(payload);
  if (!line) return;
  process.stdout.write(line + '\n');
}

function makeError(id, code, message, data) {
  if (id === undefined || id === null) return null;
  return {
    jsonrpc: '2.0',
    id,
    error: { code, message, ...(data !== undefined ? { data } : {}) },
  };
}

async function forwardMessage(rawLine) {
  let parsed;
  try {
    parsed = JSON.parse(rawLine);
  } catch (err) {
    writeJsonRpc(makeError(null, -32700, `Invalid JSON: ${err.message}`));
    return;
  }

  const reqId = Array.isArray(parsed) ? undefined : parsed?.id;
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
    'User-Agent': `sigpik-mcp/${VERSION}`,
  };
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
  if (sessionId) headers['Mcp-Session-Id'] = sessionId;

  let response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(parsed),
    });
  } catch (err) {
    writeJsonRpc(
      makeError(reqId, -32000, `Failed to reach Sigpik MCP (${endpoint}): ${err.message}`),
    );
    return;
  }

  const nextSession = response.headers.get('mcp-session-id');
  if (nextSession) sessionId = nextSession;

  if (response.status === 202 || response.status === 204) {
    return;
  }

  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  const bodyText = await response.text();

  if (response.status === 401) {
    writeJsonRpc(
      makeError(
        reqId,
        -32001,
        'Sigpik MCP authentication required. Set SIGPIK_API_KEY (or pass --api-key) with a free key from https://sigpik.com/developers (100 free calls/month).',
        { status: 401, endpoint },
      ),
    );
    return;
  }

  if (!response.ok) {
    let errBody = bodyText;
    try {
      errBody = JSON.parse(bodyText);
    } catch {
      /* keep raw text */
    }
    writeJsonRpc(
      makeError(reqId, -32002, `Sigpik MCP HTTP ${response.status}`, errBody),
    );
    return;
  }

  if (!bodyText.trim()) return;

  if (contentType.includes('text/event-stream')) {
    for (const chunk of bodyText.split(/\r?\n\r?\n/)) {
      const dataLines = chunk
        .split(/\r?\n/)
        .filter((l) => l.startsWith('data:'))
        .map((l) => l.slice(5).trimStart());
      if (!dataLines.length) continue;
      const joined = dataLines.join('\n').trim();
      if (!joined || joined === '[DONE]') continue;
      writeJsonRpc(joined);
    }
    return;
  }

  writeJsonRpc(bodyText);
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

const pending = new Set();
rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  const task = forwardMessage(trimmed)
    .catch((err) => {
      process.stderr.write(`[sigpik-mcp] unexpected error: ${err?.stack || err}\n`);
    })
    .finally(() => pending.delete(task));
  pending.add(task);
});

rl.on('close', async () => {
  await Promise.allSettled([...pending]);
  process.exitCode = 0;
});
