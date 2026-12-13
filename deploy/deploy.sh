#!/usr/bin/env bash
# Déploiement de dktechnologiesmaroc.com sur un VPS Ubuntu/Debian.
# Usage (en root sur le VPS) :
#   curl -fsSL https://raw.githubusercontent.com/anasmak04/dktechno/main/deploy/deploy.sh | bash
# ou, depuis un clone : bash deploy/deploy.sh
# Relancer le même script pour chaque mise à jour.
set -euo pipefail

DOMAIN="dktechnologiesmaroc.com"
REPO="https://github.com/anasmak04/dktechno.git"
SRC="/opt/dktechno"
WEB="/var/www/dktechnologiesmaroc"
EMAIL="${CERTBOT_EMAIL:-}"   # optionnel : export CERTBOT_EMAIL=vous@exemple.com

export DEBIAN_FRONTEND=noninteractive

# 1. Paquets (une seule fois)
if ! command -v nginx >/dev/null; then apt-get update -y && apt-get install -y nginx; fi
if ! command -v git >/dev/null; then apt-get install -y git; fi
if ! command -v node >/dev/null || [ "$(node -v | cut -d. -f1 | tr -d v)" -lt 20 ]; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi
if ! command -v certbot >/dev/null; then apt-get install -y certbot python3-certbot-nginx; fi

# 2. Code source
if [ -d "$SRC/.git" ]; then
  git -C "$SRC" fetch --depth 1 origin main
  git -C "$SRC" reset --hard origin/main
else
  git clone --depth 1 "$REPO" "$SRC"
fi

# 3. Build statique
cd "$SRC"
npm ci
STATIC_EXPORT=true NEXT_PUBLIC_SITE_URL="https://$DOMAIN" npx next build

# 4. Publication atomique (garde les 3 dernières versions)
RELEASE="$WEB/releases/$(date +%Y%m%d%H%M%S)"
mkdir -p "$RELEASE"
cp -a out/. "$RELEASE/"
ln -sfn "$RELEASE" "$WEB/current"
ls -1dt "$WEB"/releases/* | tail -n +4 | xargs -r rm -rf

# 5. nginx (une seule fois — on ne réécrase pas la config modifiée par certbot)
CONF="/etc/nginx/sites-available/$DOMAIN"
if [ ! -f "$CONF" ]; then
  cp "$SRC/deploy/nginx-dktechnologiesmaroc.conf" "$CONF"
  ln -sf "$CONF" "/etc/nginx/sites-enabled/$DOMAIN"
fi
nginx -t
systemctl reload nginx

# 6. HTTPS (une seule fois, quand le DNS pointe vers ce VPS)
if [ ! -d "/etc/letsencrypt/live/$DOMAIN" ]; then
  MYIP="$(curl -fsS4 https://ifconfig.me || true)"
  DNSIP="$(getent ahostsv4 "$DOMAIN" | awk 'NR==1{print $1}')"
  if [ -n "$MYIP" ] && [ "$MYIP" = "$DNSIP" ]; then
    if [ -n "$EMAIL" ]; then M=(-m "$EMAIL"); else M=(--register-unsafely-without-email); fi
    certbot --nginx --non-interactive --agree-tos "${M[@]}" --redirect \
      -d "$DOMAIN" -d "www.$DOMAIN"
  else
    echo "⚠ DNS de $DOMAIN = '$DNSIP', IP du VPS = '$MYIP'. HTTPS ignoré : relancez le script après propagation DNS."
  fi
fi

echo "✔ Déployé : $(readlink -f "$WEB/current")"
