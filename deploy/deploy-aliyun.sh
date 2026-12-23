#!/usr/bin/env bash
set -euo pipefail

# Build root-domain production static site and rsync to Alibaba Cloud server.
# Usage:
#   SERVER_IP=<ip> [SERVER_USER=root] [SSH_KEY=~/.ssh/starway_aliyun] ./deploy/deploy-aliyun.sh

: "${SERVER_IP:?Set SERVER_IP to the Alibaba Cloud Lightweight Server public IP}"
SERVER_USER="${SERVER_USER:-root}"
SSH_OPTS=(-o StrictHostKeyChecking=accept-new)
if [[ -n "${SSH_KEY:-}" ]]; then
  SSH_OPTS+=(-i "${SSH_KEY}")
fi

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
cd "${PROJECT_DIR}"

echo "==> Building production root bundle (https://www.starwayai.com)..."
SITE_URL=https://www.starwayai.com SITE_BASE=/ npm run build

for f in dist/index.html dist/en/index.html dist/capabilities/index.html dist/solutions/index.html dist/about/index.html dist/contact/index.html dist/404.html dist/sitemap.xml; do
  if [[ ! -f "${f}" ]]; then
    echo "ERROR: Missing expected build artifact: ${f}" >&2
    exit 1
  fi
done

echo "==> Syncing dist/ to ${SERVER_USER}@${SERVER_IP}:/var/www/starwayai/dist/..."
rsync -az --delete --exclude='.well-known' -e "ssh ${SSH_OPTS[*]}" dist/ "${SERVER_USER}@${SERVER_IP}:/var/www/starwayai/dist/"

echo "==> Deployment complete. Verify http://${SERVER_IP}/ or https://www.starwayai.com/"
