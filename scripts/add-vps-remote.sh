#!/bin/bash
#
# add-vps-remote.sh
#
# Adiciona (ou atualiza) o remote "vps" no repositório local, apontando
# para o repositório bare na sua VPS, e faz o primeiro push.
#
# Uso (rode na sua máquina local, dentro da pasta do projeto):
#   bash scripts/add-vps-remote.sh IP_OU_HOST_DA_VPS [nome_do_remote]
#
# Exemplo:
#   bash scripts/add-vps-remote.sh 203.0.113.42
#   bash scripts/add-vps-remote.sh meudominio.com producao

set -euo pipefail

REPO_NAME="recupera-credito-vip"
REMOTE_PATH="/home/git/repos/${REPO_NAME}.git"
BRANCH="main"

if [ $# -lt 1 ]; then
    echo "Uso: bash $0 IP_OU_HOST_DA_VPS [nome_do_remote]" >&2
    exit 1
fi

VPS_HOST="$1"
REMOTE_NAME="${2:-vps}"
REMOTE_URL="git@${VPS_HOST}:${REMOTE_PATH}"

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
    echo "ERRO: rode este script dentro do repositório git." >&2
    exit 1
fi

if git remote | grep -q "^${REMOTE_NAME}$"; then
    echo ">> Remote '${REMOTE_NAME}' já existe — atualizando URL para ${REMOTE_URL}"
    git remote set-url "${REMOTE_NAME}" "${REMOTE_URL}"
else
    echo ">> Adicionando remote '${REMOTE_NAME}' -> ${REMOTE_URL}"
    git remote add "${REMOTE_NAME}" "${REMOTE_URL}"
fi

echo
echo ">> Remotes configurados:"
git remote -v

echo
echo ">> Testando conexão SSH com a VPS..."
if ssh -o BatchMode=yes -o ConnectTimeout=5 "git@${VPS_HOST}" "echo ok" 2>/dev/null; then
    echo "   conexão OK."
else
    echo "   AVISO: não consegui conectar como git@${VPS_HOST} sem senha."
    echo "   Verifique se sua chave pública está em /home/git/.ssh/authorized_keys na VPS."
fi

echo
echo ">> Fazendo push da branch '${BRANCH}' para '${REMOTE_NAME}'..."
git push -u "${REMOTE_NAME}" "${BRANCH}"

echo
echo "============================================================"
echo " Pronto. A partir de agora, use:"
echo "   git push ${REMOTE_NAME} ${BRANCH}"
echo "============================================================"
