#!/usr/bin/env bash
# GPL Backup — sync diário Dropbox → Vultr Object Storage
# Roda como oneshot disparado pelo systemd timer (gpl-backup.timer).
#
# Pré-requisito: /etc/gpl-backup/rclone.conf deve conter os remotes
# [dropbox] (token OAuth) e [vultr] (chaves S3). Veja rclone.conf.example.

set -euo pipefail

CONF="/etc/gpl-backup/rclone.conf"
BUCKET="vultr:gp-juridico-2026"
DROPBOX_BASE="dropbox:Gustavo Peixoto Lima_Advocacia e Consultoria Jurídica"
LOG_DIR="/var/log/gpl-backup"
FOLDERS=("LIDERHUB" "ARMAN")

if [[ ! -r "$CONF" ]]; then
  echo "ERROR: $CONF não encontrado ou sem permissão. Configure rclone primeiro." >&2
  exit 1
fi

mkdir -p "$LOG_DIR"
STAMP="$(date +%Y%m%d)"
LOG="$LOG_DIR/sync-$STAMP.log"

{
  echo "=== Sync iniciado em $(date -Is) ==="
  for folder in "${FOLDERS[@]}"; do
    echo "--- Sync $folder ---"
    rclone sync \
      "$DROPBOX_BASE/$folder" \
      "$BUCKET/$folder" \
      --config "$CONF" \
      --transfers 8 \
      --checkers 16 \
      --retries 3 \
      --low-level-retries 10 \
      --fast-list \
      --exclude ".dropbox" \
      --exclude ".dropbox.attr" \
      --exclude "Thumbs.db" \
      --exclude "desktop.ini" \
      --exclude "~\$*" \
      --log-level INFO \
      --stats 0 \
      || echo "WARN: rclone retornou erro em $folder (exit=$?)"
    echo "--- Fim $folder ---"
  done
  echo "=== Sync terminado em $(date -Is) ==="
} >> "$LOG" 2>&1
