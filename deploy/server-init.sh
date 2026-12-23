#!/usr/bin/env bash
set -euo pipefail

# One-time bootstrap script for Alibaba Cloud Domestic Lightweight Application Server (Ubuntu 24.04 / Debian 12)
# Usage on server (as root):
#   bash server-init.sh

export DEBIAN_FRONTEND=noninteractive

apt-get update -y
apt-get install -y nginx certbot python3-certbot-nginx rsync curl

mkdir -p /var/www/starwayai/dist
chown -R www-data:www-data /var/www/starwayai

# Remove default site if present
rm -f /etc/nginx/sites-enabled/default

# Stage 1 HTTP config (works by IP before DNS switch and serves ACME challenge for Certbot)
cat >/etc/nginx/sites-available/starwayai.conf <<'NGINX'
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    server_name starwayai.com www.starwayai.com _;

    root /var/www/starwayai/dist;
    index index.html;

    location = /sy { return 301 /; }
    location = /sy/ { return 301 /; }
    location = /sy_EN { return 301 /en/; }
    location = /sy_EN/ { return 301 /en/; }

    location ~* \.(?:css|js|png|jpg|jpeg|webp|svg|ttf|woff2|ico)$ {
        expires 30d;
        add_header Cache-Control "public, max-age=2592000";
        try_files $uri =404;
    }

    location / {
        try_files $uri $uri/ =404;
    }

    error_page 404 /404.html;
    location = /404.html {
        internal;
    }

    gzip on;
    gzip_types text/plain text/css application/javascript application/xml text/xml image/svg+xml;
}
NGINX

ln -sf /etc/nginx/sites-available/starwayai.conf /etc/nginx/sites-enabled/starwayai.conf
nginx -t
systemctl enable nginx
systemctl reload nginx

echo "Bootstrap complete. Upload dist/ to /var/www/starwayai/dist/ and verify http://<SERVER_IP>/ before switching DNS."
