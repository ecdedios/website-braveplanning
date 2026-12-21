#!/usr/bin/env bash
# One-time server setup. Usage: scripts/provision.sh root@167.71.245.242
set -euo pipefail
HOST="${1:?usage: provision.sh user@host}"
cd "$(dirname "$0")/.."

scp -q deploy/bravex.service deploy/nginx.conf "$HOST":/tmp/
ssh "$HOST" 'bash -s' <<'REMOTE'
set -euo pipefail
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y -qq curl ca-certificates build-essential python3 rsync nginx ufw certbot python3-certbot-nginx fail2ban unattended-upgrades
if ! command -v node >/dev/null || [ "$(node -v | cut -d. -f1 | tr -d v)" -lt 22 ]; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y -qq nodejs
fi
id bravex >/dev/null 2>&1 || useradd --system --create-home --home-dir /srv/bravex --shell /usr/sbin/nologin bravex
mkdir -p /srv/bravex/app /var/lib/bravex
chown -R bravex:bravex /srv/bravex /var/lib/bravex
if [ ! -f /etc/bravex.env ]; then
  cat > /etc/bravex.env <<ENV
DATABASE_PATH=/var/lib/bravex/bravex.db
SITE_URL=http://167.71.245.242
CONTACT_EMAIL=
INSTAGRAM_URL=
FACEBOOK_URL=
ENV
  chmod 640 /etc/bravex.env; chown root:bravex /etc/bravex.env
fi
install -m 644 /tmp/bravex.service /etc/systemd/system/bravex.service
install -m 644 /tmp/nginx.conf /etc/nginx/sites-available/bravex
ln -sf /etc/nginx/sites-available/bravex /etc/nginx/sites-enabled/bravex
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl reload nginx
systemctl daemon-reload && systemctl enable bravex
ufw allow OpenSSH >/dev/null; ufw allow 'Nginx Full' >/dev/null; ufw --force enable
systemctl enable --now fail2ban
# 2GB box: add swap so `next build` doesn't OOM
if ! swapon --show | grep -q .; then
  fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
  echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi
node -v
REMOTE
