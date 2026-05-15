#!/bin/bash
#
# setup-vps-remote.sh
#
# Configura uma VPS como servidor Git para o projeto recupera-credito-vip.
# Cria o usuário "git", instala uma chave SSH, cria o repositório bare e
# o hook post-receive que faz deploy automático em /var/www.
#
# Uso (rode na VPS como root):
#   bash setup-vps-remote.sh "ssh-ed25519 AAAA...sua-chave-publica..."
#
# Depois, na sua máquina local:
#   git remote add vps git@IP_DA_VPS:/home/git/repos/recupera-credito-vip.git
#   git push vps main

set -euo pipefail

REPO_NAME="recupera-credito-vip"
GIT_USER="git"
REPO_DIR="/home/${GIT_USER}/repos/${REPO_NAME}.git"
DEPLOY_DIR="/var/www/${REPO_NAME}"
BRANCH="main"

if [ "$(id -u)" -ne 0 ]; then
    echo "ERRO: execute este script como root." >&2
    exit 1
fi

if [ $# -lt 1 ] || [ -z "$1" ]; then
    echo "Uso: bash $0 \"<chave_publica_ssh>\"" >&2
    echo "Ex.: bash $0 \"ssh-ed25519 AAAAC3... user@host\"" >&2
    exit 1
fi

PUB_KEY="$1"

echo ">> Criando usuário '${GIT_USER}' (se não existir)..."
if ! id -u "${GIT_USER}" >/dev/null 2>&1; then
    adduser --disabled-password --gecos "" "${GIT_USER}"
else
    echo "   usuário já existe, ok."
fi

echo ">> Instalando chave pública SSH..."
install -d -m 700 -o "${GIT_USER}" -g "${GIT_USER}" "/home/${GIT_USER}/.ssh"
touch "/home/${GIT_USER}/.ssh/authorized_keys"
chmod 600 "/home/${GIT_USER}/.ssh/authorized_keys"
chown "${GIT_USER}:${GIT_USER}" "/home/${GIT_USER}/.ssh/authorized_keys"
if ! grep -qF "${PUB_KEY}" "/home/${GIT_USER}/.ssh/authorized_keys"; then
    echo "${PUB_KEY}" >> "/home/${GIT_USER}/.ssh/authorized_keys"
    echo "   chave adicionada."
else
    echo "   chave já presente, pulando."
fi

echo ">> Garantindo que git está instalado..."
if ! command -v git >/dev/null 2>&1; then
    apt-get update && apt-get install -y git
fi

echo ">> Criando repositório bare em ${REPO_DIR}..."
sudo -u "${GIT_USER}" mkdir -p "/home/${GIT_USER}/repos"
if [ ! -d "${REPO_DIR}" ]; then
    sudo -u "${GIT_USER}" git init --bare "${REPO_DIR}"
else
    echo "   repositório já existe, pulando."
fi

echo ">> Criando pasta de deploy ${DEPLOY_DIR}..."
mkdir -p "${DEPLOY_DIR}"
chown -R "${GIT_USER}:${GIT_USER}" "${DEPLOY_DIR}"

echo ">> Instalando hook post-receive (deploy automático)..."
HOOK="${REPO_DIR}/hooks/post-receive"
cat > "${HOOK}" <<EOF
#!/bin/bash
set -e
GIT_WORK_TREE=${DEPLOY_DIR}
GIT_DIR=${REPO_DIR}
BRANCH=${BRANCH}

while read oldrev newrev ref; do
    if [ "\$ref" = "refs/heads/\$BRANCH" ]; then
        echo ">> Deploy: atualizando \$GIT_WORK_TREE"
        git --work-tree=\$GIT_WORK_TREE --git-dir=\$GIT_DIR checkout -f \$BRANCH
        cd \$GIT_WORK_TREE
        if [ -f package.json ] && command -v npm >/dev/null 2>&1; then
            echo ">> npm install"
            npm install --production=false
            echo ">> npm run build"
            npm run build
        fi
        echo ">> Deploy concluído."
    fi
done
EOF
chmod +x "${HOOK}"
chown "${GIT_USER}:${GIT_USER}" "${HOOK}"

echo
echo "============================================================"
echo " VPS configurada com sucesso."
echo "============================================================"
echo " Repositório bare : ${REPO_DIR}"
echo " Pasta de deploy  : ${DEPLOY_DIR}"
echo " Branch monitorado: ${BRANCH}"
echo
echo " Na sua máquina local, rode:"
echo "   git remote add vps ${GIT_USER}@SEU_IP:${REPO_DIR}"
echo "   git push vps ${BRANCH}"
echo "============================================================"
