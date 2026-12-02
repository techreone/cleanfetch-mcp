# MCP directory submission pack

Prepared 2026-12-03. Nothing here is submitted yet: the hosted discovery fix and both npm packages must ship first.

## Ready to automate (after approval)

| Target | Method | Input | Blocker |
| --- | --- | --- | --- |
| npm `cleanfetch-mcp` | `npm publish --access public` | `cleanfetch-mcp` tarball | npm login is `techreone`; 2FA or token needed if the CLI asks |
| npm `@cleanfetch/cli` / `cleanfetch` | `npm publish --access public` | both tarballs | same account |
| GitHub `techreone/cleanfetch-mcp` | `gh repo create --private`? | this directory | public repo is required by the Official Registry for `io.github.techreone/cleanfetch`; publish public |
| Official MCP Registry | `mcp-publisher validate` then `publish` via GitHub OIDC | `server.json` | tag `v0.1.0` and public repo first |
| Glama | connector exists; re-crawl after deploy | `https://glama.ai/mcp/connectors/dev.cleanfetch.api/clean-fetch` | needs the deployed `tools/list` |
| LobeHub MCP | **published** | https://lobehub.com/mcp/techreone-cleanfetch-mcp | `lhm plugin publish` after `lhm login` + `lhm github connect` |
| awesome-mcp-servers PR | `gh` fork + PR | one JSON/YAML row | upstream review, no login extra |

## Needs a human sign-in or captcha

| Target | Where | What to paste |
| --- | --- | --- |
| Smithery | https://smithery.ai (GitHub login) | repo URL `https://github.com/techreone/cleanfetch-mcp`; it reads `server.json` |
| PulseMCP | https://www.pulsemcp.com/submit | name CleanFetch, URL https://api.cleanfetch.dev/mcp, repo, docs https://cleanfetch.dev/docs/mcp |
| mcp.so | https://mcp.so/submit | same fields; GitHub login |
| Official Registry fallback | https://registry.modelcontextprotocol.io | use `mcp-publisher login github` if OIDC cannot run |

## Listing copy

Name: CleanFetch
Tagline: Public web data for AI agents: one JSON envelope, 1,100+ mapped operations, four context-saving tools.
Remote URL: https://api.cleanfetch.dev/mcp
Repository: https://github.com/techreone/cleanfetch-mcp
Docs: https://cleanfetch.dev/docs/mcp
Install: npx -y cleanfetch-mcp
Auth: x-api-key or Authorization: Bearer (CLEANFETCH_API_KEY for stdio)
Tags: public-data, web-scraping, trends, hackernews, github, youtube, mcp

Notes for reviewers: discovery (initialize, tools/list) is open; billing tools require a free key; cache hits cost 0 credits; mapped routes return 503 at 0 credits.
