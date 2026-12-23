#!/bin/bash
curl -s -o /dev/null -m 2 http://127.0.0.1:3099/api/ping && exit 0
cp /home/claude/work/web3d/pkg/server.js /tmp/srvalb/server.js
cd /tmp/srvalb && PORT=3099 DATA_DIR=/tmp/srvalb/data ADMIN_KEY=test-cle-locale-123 setsid nohup node server.js > /tmp/srvalb/log 2>&1 < /dev/null &
sleep 1.2; curl -s -o /dev/null -w "serveur %{http_code}\n" http://127.0.0.1:3099/api/ping
