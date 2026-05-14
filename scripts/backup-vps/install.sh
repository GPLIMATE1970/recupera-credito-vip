#!/usr/bin/env bash
# GPL Backup — instalador no VPS Linux (Debian/Ubuntu/Rocky/Alma).
# Executar como root: sudo bash install.sh

set -euo pipefail

if [[ $EUID -ne 0 ]]; then
  echo "Rode como root: sudo bash $0" >&2
  exit 1
fi

SRC_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
INSTALL_DIR="/opt/gpl-backup"
CONF_DIR="/etc/gpl-backup"
LOG_DIR="/var/log/gpl-backup"

echo ">> Instalando rclone (se ainda não instalado)..."
if ! command -v rclone >/dev/null 2>&1; then
  curl -fsSL https://rclone.org/install.sh | bash
else
  echo "   rclone já presente: $(rclone version | head -1)"
fi

echo ">> Criando diretórios..."
install -d -m 0755 "$INSTALL_DIR"
install -d -m 0750 "$CONF_DIR"
install -d -m 0755 "$LOG_DIR"

echo ">> Copiando sync.sh para $INSTALL_DIR..."
install -m 0755 "$SRC_DIR/sync.sh" "$INSTALL_DIR/sync.sh"

echo ">> Copiando units systemd..."
install -m 0644 "$SRC_DIR/gpl-backup.service" /etc/systemd/system/gpl-backup.service
install -m 0644 "$SRC_DIR/gpl-backup.timer"   /etc/systemd/system/gpl-backup.timer

if [[ ! -f "$CONF_DIR/rclone.conf" ]]; then
  echo ">> $CONF_DIR/rclone.conf não existe; copiando template."
  install -m 0600 "$SRC_DIR/rclone.conf.example" "$CONF_DIR/rclone.conf"
  NEEDS_CONFIG=1
else
  echo "   $CONF_DIR/rclone.conf já existe; mantendo."
  NEEDS_CONFIG=0
fi

systemctl daemon-reload

cat <<EOF

============================================================
Instalação base concluída.

EOF

if [[ $NEEDS_CONFIG -eq 1 ]]; then
  cat <<EOF
PRÓXIMOS PASSOS (obrigatório antes de ativar o timer):

  1. Gere o token OAuth do Dropbox em uma máquina com navegador:
       rclone authorize "dropbox"
     Copie o JSON impresso ao final.

  2. Edite $CONF_DIR/rclone.conf e substitua:
       - bloco [dropbox] → cole o token JSON em \`token =\`
       - bloco [vultr]   → access_key_id e secret_access_key
     Comando: sudo nano $CONF_DIR/rclone.conf

  3. Teste a leitura do Dropbox (lista raiz da pasta GPL):
       sudo rclone --config $CONF_DIR/rclone.conf lsd \\
         "dropbox:Gustavo Peixoto Lima_Advocacia e Consultoria Jurídica"

  4. Teste a escrita no bucket Vultr (lista buckets):
       sudo rclone --config $CONF_DIR/rclone.conf lsd vultr:

  5. Dry-run de um sync (sem copiar nada):
       sudo /opt/gpl-backup/sync.sh   # NÃO — esse já copia.
     Em vez disso, rode dry-run manual:
       sudo rclone --config $CONF_DIR/rclone.conf sync --dry-run -v \\
         "dropbox:Gustavo Peixoto Lima_Advocacia e Consultoria Jurídica/LIDERHUB" \\
         vultr:gp-juridico-2026/LIDERHUB | head -50

  6. Ative o timer diário (02:00):
       sudo systemctl enable --now gpl-backup.timer
       systemctl list-timers gpl-backup.timer

  7. Rode manualmente uma vez (primeiro sync real):
       sudo systemctl start gpl-backup.service
       journalctl -u gpl-backup.service -n 50

EOF
else
  cat <<EOF
PRÓXIMOS PASSOS:

  - Ative/garanta o timer:
      sudo systemctl enable --now gpl-backup.timer
      systemctl list-timers gpl-backup.timer
  - Rode um sync manual:
      sudo systemctl start gpl-backup.service
      journalctl -u gpl-backup.service -n 50

EOF
fi

cat <<EOF
Logs do sync: $LOG_DIR/sync-YYYYMMDD.log
Logs do systemd: journalctl -u gpl-backup.service
============================================================
EOF
