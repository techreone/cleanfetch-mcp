# CleanFetch MCP

A hosted [Model Context Protocol](https://modelcontextprotocol.io) server for fetching public web data — pages, media, repositories and trends — through one API key and one JSON response envelope.

- Endpoint: `https://api.cleanfetch.dev/mcp` (streamable HTTP, OAuth on first sign-in)
- Docs: <https://cleanfetch.dev/docs/mcp>
- Quickstart: <https://cleanfetch.dev/docs/quickstart>
- Coverage and pricing: <https://cleanfetch.dev/pricing>

## Why a hosted server

Running your own scraper means owning proxies, retries, browser rendering, rate limits and the maintenance of 1,111 per-site adapters. CleanFetch exposes the same operations over MCP so an agent can call them directly:

- 85 networks and 1,111 operations behind a single key
- one response envelope: `data`, `meta.creditsCharged`, `meta.latencyMs`, `meta.cached`
- $1.17 per 1,000 queries, 30 credits on first OAuth sign-in

## Add it to a client

Claude Desktop / Cursor / any streamable-HTTP client:

```json
{
  "mcpServers": {
    "cleanfetch": {
      "type": "http",
      "url": "https://api.cleanfetch.dev/mcp"
    }
  }
}
```

The first connection opens an OAuth flow; after that the server uses the issued key.

## Example call

```bash
curl -s "https://api.cleanfetch.dev/v1/hackernews/top" \
  -H "Authorization: Bearer $CLEANFETCH_KEY"
```

```json
{
  "data": [ { "id": 41234567, "title": "…", "score": 214 } ],
  "meta": { "creditsCharged": 1, "latencyMs": 184, "cached": false }
}
```

## Notes

- Public data only; the same endpoint is used for the REST API and MCP.
- Errors return the envelope with `error.code`, never an HTML page.
- Issue tracker here is for the MCP integration; API questions go to the docs.
