/**
 * Resolve the API key and hosted MCP URL from flags, environment and defaults.
 *
 * Flags win over the environment. `--api-key` is accepted because desktop MCP
 * clients pass arguments as an array and do not always expose `env` in their
 * one-click install links.
 */
export const DEFAULT_MCP_URL = 'https://api.cleanfetch.dev/mcp';

export interface McpConfig {
  apiKey: string;
  mcpUrl: string;
  help: boolean;
}

export function parseArgs(argv: readonly string[]): McpConfig {
  let apiKey = process.env.CLEANFETCH_API_KEY?.trim() ?? '';
  let mcpUrl = process.env.CLEANFETCH_MCP_URL?.trim() || DEFAULT_MCP_URL;
  let help = false;

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--help' || arg === '-h') {
      help = true;
      continue;
    }
    if (arg === '--api-key') {
      apiKey = argv[index + 1]?.trim() ?? '';
      index += 1;
      continue;
    }
    if (arg.startsWith('--api-key=')) {
      apiKey = arg.slice('--api-key='.length).trim();
      continue;
    }
    if (arg === '--mcp-url') {
      mcpUrl = argv[index + 1]?.trim() || mcpUrl;
      index += 1;
      continue;
    }
    if (arg.startsWith('--mcp-url=')) {
      mcpUrl = arg.slice('--mcp-url='.length).trim() || mcpUrl;
    }
  }

  return { apiKey, mcpUrl, help };
}

export const KEY_HELP =
  'Set CLEANFETCH_API_KEY (or pass --api-key) to a CleanFetch API key (cf_live_...). Create one free at https://cleanfetch.dev/settings/apikeys.';
