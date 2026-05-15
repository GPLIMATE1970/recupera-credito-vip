# Configurar a VPS como Repositório Git

Este guia mostra como transformar sua VPS num servidor Git, permitindo que
você dê `git push` direto para a VPS — opcionalmente com deploy automático
da aplicação a cada push.

## Visão Geral

```
[Sua máquina local]  --git push vps main-->  [VPS: repositório bare]
                                                     |
                                                     v
                                            [hook post-receive]
                                                     |
                                                     v
                                            [/var/www/recupera-credito-vip]
                                              (npm install + npm run build)
```

## Pré-requisitos

- Acesso SSH como `root` (ou usuário com `sudo`) na VPS.
- Sua chave pública SSH (`~/.ssh/id_ed25519.pub` ou `~/.ssh/id_rsa.pub`) na
  máquina local. Se não tiver: `ssh-keygen -t ed25519`.

## Parte 1 — Configurar a VPS

Existem duas formas: **automatizada** (recomendada) ou **manual**.

### Forma A — Script automatizado

1. Copie sua chave pública local:

   ```bash
   cat ~/.ssh/id_ed25519.pub
   ```

2. Copie o script para a VPS e execute como `root`:

   ```bash
   scp scripts/setup-vps-remote.sh root@SEU_IP_DA_VPS:/tmp/
   ssh root@SEU_IP_DA_VPS "bash /tmp/setup-vps-remote.sh 'SUA_CHAVE_PUBLICA_AQUI'"
   ```

   O script faz tudo: cria o usuário `git`, o repositório bare, instala a
   chave SSH, configura o hook `post-receive` e prepara `/var/www`.

### Forma B — Passo a passo manual

Conectado à VPS como `root`:

```bash
# 1. Criar usuário git
adduser --disabled-password --gecos "" git

# 2. Instalar chave pública para autenticação SSH
mkdir -p /home/git/.ssh
chmod 700 /home/git/.ssh
echo "COLE_SUA_CHAVE_PUBLICA_AQUI" >> /home/git/.ssh/authorized_keys
chmod 600 /home/git/.ssh/authorized_keys
chown -R git:git /home/git/.ssh

# 3. Criar repositório bare
sudo -u git mkdir -p /home/git/repos
sudo -u git git init --bare /home/git/repos/recupera-credito-vip.git

# 4. Criar pasta de deploy
mkdir -p /var/www/recupera-credito-vip
chown -R git:git /var/www/recupera-credito-vip

# 5. Criar hook post-receive (deploy automático)
cat > /home/git/repos/recupera-credito-vip.git/hooks/post-receive <<'EOF'
#!/bin/bash
set -e
GIT_WORK_TREE=/var/www/recupera-credito-vip
GIT_DIR=/home/git/repos/recupera-credito-vip.git
BRANCH=main

while read oldrev newrev ref; do
    if [ "$ref" = "refs/heads/$BRANCH" ]; then
        echo ">> Deploy: atualizando $GIT_WORK_TREE"
        git --work-tree=$GIT_WORK_TREE --git-dir=$GIT_DIR checkout -f $BRANCH
        cd $GIT_WORK_TREE
        if [ -f package.json ]; then
            echo ">> npm install"
            npm install --production=false
            echo ">> npm run build"
            npm run build
        fi
        echo ">> Deploy concluído."
    fi
done
EOF
chmod +x /home/git/repos/recupera-credito-vip.git/hooks/post-receive
chown git:git /home/git/repos/recupera-credito-vip.git/hooks/post-receive
```

## Parte 2 — Configurar a máquina local

Dentro da pasta do projeto:

```bash
# Adicionar a VPS como remote (use o nome "vps")
git remote add vps git@SEU_IP_DA_VPS:/home/git/repos/recupera-credito-vip.git

# Verificar
git remote -v

# Enviar o código pela primeira vez
git push vps main
```

A partir daí, basta `git push vps main` para enviar atualizações.

> Atalho: use o script `scripts/add-vps-remote.sh SEU_IP_DA_VPS` para
> automatizar essa parte.

## Comandos úteis

```bash
# Ver os remotes configurados
git remote -v

# Trocar a URL de um remote já existente
git remote set-url vps git@NOVO_IP:/home/git/repos/recupera-credito-vip.git

# Remover um remote
git remote remove vps

# Push para vários remotes ao mesmo tempo (ex: GitHub + VPS)
git push origin main && git push vps main
```

## Solução de problemas

**`Permission denied (publickey)` ao fazer push:**
- Confirme que a chave pública local está em `/home/git/.ssh/authorized_keys` na VPS.
- Teste a conexão SSH: `ssh git@SEU_IP_DA_VPS` — deve conectar sem pedir senha.

**O hook `post-receive` não roda:**
- Verifique permissão de execução: `ls -l /home/git/repos/recupera-credito-vip.git/hooks/post-receive`.
- Veja a saída do push: erros do hook aparecem ali.

**`npm: command not found` no hook:**
- Instale Node.js na VPS: `curl -fsSL https://deb.nodesource.com/setup_20.x | bash - && apt install -y nodejs`.
