import assert from 'node:assert/strict';
import test from 'node:test';

import { DEFAULT_MCP_URL, parseArgs } from '../src/config.js';

test('defaults to the hosted endpoint and the environment key', () => {
  process.env.CLEANFETCH_API_KEY = 'cf_live_env';
  delete process.env.CLEANFETCH_MCP_URL;
  const config = parseArgs([]);
  assert.equal(config.apiKey, 'cf_live_env');
  assert.equal(config.mcpUrl, DEFAULT_MCP_URL);
  assert.equal(config.help, false);
});

test('--api-key and --mcp-url override the environment', () => {
  process.env.CLEANFETCH_API_KEY = 'cf_live_env';
  process.env.CLEANFETCH_MCP_URL = 'https://staging.example.dev/mcp';
  const config = parseArgs([
    '--api-key',
    'cf_live_flag',
    '--mcp-url=https://cleanfetch.dev/api/mcp',
  ]);
  assert.equal(config.apiKey, 'cf_live_flag');
  assert.equal(config.mcpUrl, 'https://cleanfetch.dev/api/mcp');
});

test('an empty environment key stays empty so the tool can explain it', () => {
  process.env.CLEANFETCH_API_KEY = '   ';
  const config = parseArgs([]);
  assert.equal(config.apiKey, '');
});

test('--help is recognized without touching the key', () => {
  delete process.env.CLEANFETCH_API_KEY;
  const config = parseArgs(['-h']);
  assert.equal(config.help, true);
});
