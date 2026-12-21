#!/usr/bin/env bash
# Deploy: sync source, build on the server, restart. Usage: scripts/deploy.sh root@167.71.245.242
set -euo pipefail
HOST="${1:?usage: deploy.sh user@host}"
cd "$(dirname "$0")/.."

rsync -az --delete \
  --exclude node_modules --exclude .next --exclude .git --exclude data \
  --exclude '.env*' --exclude .DS_Store --exclude tests \
  ./ "$HOST":/srv/bravex/app/
ssh "$HOST" 'bash -s' <<'REMOTE'
set -euo pipefail
chown -R bravex:bravex /srv/bravex/app
cd /srv/bravex/app
# build-time vars (SITE_URL etc.) come from the same env file the service uses
sudo -u bravex bash -c 'set -a; . /etc/bravex.env; set +a; npm ci --no-audit --no-fund && npm run build'
systemctl restart bravex
sleep 3
systemctl is-active bravex
curl -fsS -o /dev/null -w "local HTTP %{http_code}\n" http://127.0.0.1:3000/
REMOTE
