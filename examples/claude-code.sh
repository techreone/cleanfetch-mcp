#!/usr/bin/env bash
# Claude Code: register the stdio server for the current project.
set -euo pipefail
: "${CLEANFETCH_API_KEY:?Set CLEANFETCH_API_KEY first}"
claude mcp add cleanfetch --env "CLEANFETCH_API_KEY=$CLEANFETCH_API_KEY" -- npx -y @cleanfetch/mcp
echo "Added. Run: claude mcp list"
