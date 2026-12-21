# braveplanning.com

Pre-launch signup site for Brave Planning (Next.js, SQLite, Tailwind).

## Develop

```bash
cp .env.example .env.local
npm install
npm run dev      # http://localhost:3000
npm test
npm run export:signups
```

## Deploy (DigitalOcean droplet, Ubuntu 24.04)

```bash
scripts/provision.sh root@<ip>   # one time: node, nginx, systemd, ufw, swap
scripts/deploy.sh root@<ip>      # rsync, build on server, restart
```

Production settings live in `/etc/bravex.env` on the server; `SITE_URL` and
`CONTACT_EMAIL` are read at build time, so redeploy after changing them.
HTTPS: `certbot --nginx -d braveplanning.com -d www.braveplanning.com`.
The signup database is `/var/lib/bravex/bravex.db`. If using Cloudflare, set SSL mode to Full (strict).
