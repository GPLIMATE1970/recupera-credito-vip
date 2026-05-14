#!/usr/bin/env bash
# Bootstrap: baixa todos os arquivos do backup-vps via curl e roda install.sh.
# Uso (no VPS, como root):
#   curl -fsSL https://raw.githubusercontent.com/gplimate1970/recupera-credito-vip/claude/setup-vultr-storage-uE4Mk/scripts/backup-vps/bootstrap.sh | bash
#
# Não precisa de git, não precisa do repo clonado. Útil quando o git pede auth
# por qualquer motivo.

set -euo pipefail

BRANCH="claude/setup-vultr-storage-uE4Mk"
BASE="https://raw.githubusercontent.com/gplimate1970/recupera-credito-vip/${BRANCH}/scripts/backup-vps"
TMP="$(mktemp -d)"
FILES=(install.sh sync.sh rclone.conf.example gpl-backup.service gpl-backup.timer)

echo ">> Baixando arquivos do backup-vps em $TMP..."
for f in "${FILES[@]}"; do
  echo "   - $f"
  curl -fsSL "$BASE/$f" -o "$TMP/$f"
done

chmod +x "$TMP/install.sh" "$TMP/sync.sh"

echo ">> Executando install.sh..."
exec bash "$TMP/install.sh"
