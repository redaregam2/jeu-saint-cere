#!/bin/bash
# Installe (ou met à jour) « Tous chez Maury ! » en ligne sur le VPS.
# À lancer en root, depuis ce dossier :  bash install.sh            (adresse : jeu.aderabi.fr)
#                                  ou :  bash install.sh autre.aderabi.fr
set -euo pipefail
DOMAIN="${1:-jeu.aderabi.fr}"
DIR=/opt/jeu-saint-cere
PORT=3077
cd "$(dirname "$0")"

NODE="$(command -v node || true)"
[ -n "$NODE" ] || { echo "Node n'est pas installé sur le VPS."; exit 1; }
NODE="$(readlink -f "$NODE")"
MAJOR="$("$NODE" -v | sed 's/^v//; s/\..*//')"
[ "$MAJOR" -ge 18 ] || { echo "Il faut Node 18 ou plus (installé : $("$NODE" -v))."; exit 1; }

# 0. sur ce VPS, le jeu tourne dans un conteneur Docker (« jeu-saint-cere ») derrière le Caddy d'aderabi :
#    on met les fichiers à jour puis on RECRÉE ce conteneur (sinon il garde l'ancien programme en mémoire).
if command -v docker >/dev/null 2>&1 && docker ps -a --format '{{.Names}}' | grep -qx jeu-saint-cere; then
  mkdir -p "$DIR"
  install -m 644 server.js "$DIR/server.js"
  NEW="$DIR/public.new"; rm -rf "$NEW"; cp -a public "$NEW"; chmod -R a+rX "$NEW"
  if [ -d "$DIR/public" ]; then rm -rf "$DIR/public.old"; mv "$DIR/public" "$DIR/public.old"; fi
  mv "$NEW" "$DIR/public"; rm -rf "$DIR/public.old"
  echo "Fichiers du jeu : $(du -sh "$DIR/public" | cut -f1)"
  CADDY=aderabi-caddy-1
  NET=$(docker inspect "$CADDY" -f '{{range $k, $v := .NetworkSettings.Networks}}{{$k}} {{end}}' | awk '{print $1}')
  touch /etc/jeu-saint-cere.env; chmod 600 /etc/jeu-saint-cere.env
  docker rm -f jeu-saint-cere >/dev/null
  docker run -d --name jeu-saint-cere --restart unless-stopped --network "$NET" --env-file /etc/jeu-saint-cere.env \
    -e HOST=0.0.0.0 -e PORT=3077 -e DATA_DIR=/data -v jeu-saint-cere-data:/data -v "$DIR":/app:ro -w /app node:22-alpine node server.js >/dev/null
  systemctl disable --now jeu-saint-cere >/dev/null 2>&1 || true
  for t in 1 2 3 4 5 6 7 8; do sleep 1; docker exec "$CADDY" wget -qO- http://jeu-saint-cere:3077/api/questions >/dev/null 2>&1 && break; done
  if docker exec "$CADDY" wget -qO- http://jeu-saint-cere:3077/api/questions >/dev/null 2>&1; then echo "Serveur du jeu (Docker) : OK"
    # mise à jour automatique depuis GitHub + sauvegardes (ne bloque jamais l'installation)
    if [ -f deploy/mise-en-place.sh ]; then bash deploy/mise-en-place.sh || echo "(mise à jour automatique : pas pu être mise en place cette fois)"; fi
    echo; echo "C'est en ligne : https://$DOMAIN"; exit 0
  else echo "Le conteneur du jeu ne répond pas :"; docker logs --tail 20 jeu-saint-cere; exit 1; fi
fi

# 1. les fichiers : on prépare la nouvelle version à côté, puis on bascule d'un coup
mkdir -p "$DIR"
install -m 644 server.js "$DIR/server.js"
NEW="$DIR/public.new"; rm -rf "$NEW"; cp -a public "$NEW"; chmod -R a+rX "$NEW"
if [ -d "$DIR/public" ]; then rm -rf "$DIR/public.old"; mv "$DIR/public" "$DIR/public.old"; fi
mv "$NEW" "$DIR/public"; rm -rf "$DIR/public.old"
echo "Fichiers du jeu : $(du -sh "$DIR/public" | cut -f1)"

# 2. le service (redémarre tout seul, garde les parties dans /var/lib/jeu-saint-cere)
if [[ "$NODE" == /root/* ]]; then RUNAS="User=root"; else RUNAS="DynamicUser=yes"; fi
cat > /etc/systemd/system/jeu-saint-cere.service <<UNIT
[Unit]
Description=Tous chez Maury ! (parties en ligne)
After=network.target

[Service]
ExecStart=$NODE $DIR/server.js
WorkingDirectory=$DIR
Environment=PORT=$PORT
Environment=DATA_DIR=/var/lib/jeu-saint-cere
EnvironmentFile=-/etc/jeu-saint-cere.env
$RUNAS
StateDirectory=jeu-saint-cere
Restart=always
RestartSec=2

[Install]
WantedBy=multi-user.target
UNIT
systemctl daemon-reload
systemctl enable jeu-saint-cere >/dev/null 2>&1
systemctl restart jeu-saint-cere
sleep 2
if curl -fsS "http://127.0.0.1:$PORT/api/ping" >/dev/null && curl -fsS -o /dev/null "http://127.0.0.1:$PORT/js/board3d.js"; then echo "Serveur du jeu : OK"
else echo "Le serveur du jeu ne répond pas :"; journalctl -u jeu-saint-cere --no-pager | tail -20; exit 1; fi

# 3. Caddy : ajoute le sous-domaine (avant le bloc *.aderabi.fr s'il existe), une seule fois
CF=/etc/caddy/Caddyfile
if [ ! -f "$CF" ]; then
  echo "Proxy : déjà en place (pas de $CF ici), rien à changer."
elif grep -qE "^[[:space:]]*$DOMAIN[[:space:]]*\{" "$CF"; then
  echo "Caddy connaît déjà $DOMAIN : rien à changer."
else
  BAK="$CF.bak-$(date +%Y%m%d-%H%M%S)"; cp "$CF" "$BAK"
  python3 - "$CF" "$DOMAIN" "$PORT" <<'PY'
import sys, re
cf, dom, port = sys.argv[1:]
block = f"{dom} {{\n\t@pages not path /api/*\n\tencode @pages gzip\n\treverse_proxy 127.0.0.1:{port}\n}}\n\n"
s = open(cf).read()
m = re.search(r'(?m)^[ \t]*\*\.[^\s{]+.*\{', s)
s = s[:m.start()] + block + s[m.start():] if m else s.rstrip('\n') + '\n\n' + block
open(cf, 'w').write(s)
PY
  if caddy validate --config "$CF" --adapter caddyfile >/dev/null 2>&1; then
    systemctl reload caddy && echo "Caddy : $DOMAIN ajouté (sauvegarde : $BAK)"
  else
    cp "$CF" "$CF.refuse"; cp "$BAK" "$CF"; echo "Caddy refuse la nouvelle config : l'ancienne est remise. Message :"
    caddy validate --config "$CF.refuse" --adapter caddyfile 2>&1 | tail -5 || true; exit 1
  fi
fi
if [ -f deploy/mise-en-place.sh ]; then bash deploy/mise-en-place.sh || echo "(mise à jour automatique : pas pu être mise en place cette fois)"; fi
echo
echo "C'est en ligne : https://$DOMAIN"
