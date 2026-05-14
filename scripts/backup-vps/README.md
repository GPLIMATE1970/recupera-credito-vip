# Backup diário Dropbox → Vultr Object Storage (deploy no VPS)

Sincroniza **diariamente às 02:00** as pastas `LIDERHUB` e `ARMAN` do Dropbox para o bucket Vultr `gp-juridico-2026`, em prefixos separados (`LIDERHUB/` e `ARMAN/`). Modo espelho com `rclone sync` (deleções no Dropbox propagam para o Vultr).

> Esta versão roda no **VPS Vultr (Linux)** e busca os arquivos direto do Dropbox via OAuth. Não depende do PC Windows estar ligado. Substitui a rotina antiga em [../backup/](../backup/) (Windows + Task Scheduler).

## Pré-requisitos

1. **Bucket Vultr** criado (`gp-juridico-2026`, região `atl2`). Habilitar *Versioning* é altamente recomendado.
2. **Chaves S3 Vultr rotacionadas** (as antigas foram expostas em chat).
3. **VPS Linux** com acesso root via SSH (Debian/Ubuntu/Rocky/Alma testados).
4. **Token OAuth do Dropbox** — gerado uma vez em máquina com navegador (passo 2 abaixo).

## Deploy — o comando único

No VPS, como root:

```bash
git clone https://github.com/gplimate1970/recupera-credito-vip.git /tmp/rcv \
  && sudo bash /tmp/rcv/scripts/backup-vps/install.sh
```

O `install.sh`:

- Instala o `rclone` (se não tiver).
- Copia `sync.sh` para `/opt/gpl-backup/sync.sh`.
- Instala as units systemd `gpl-backup.service` e `gpl-backup.timer`.
- Copia o template para `/etc/gpl-backup/rclone.conf` (modo 600).
- Imprime o passo-a-passo pós-instalação.

## Configuração das credenciais (uma única vez no VPS)

### Token OAuth do Dropbox

Em qualquer máquina com navegador (pode ser o seu PC Windows):

```bash
# instala rclone se não tiver
curl -fsSL https://rclone.org/install.sh | sudo bash

rclone authorize "dropbox"
```

Vai abrir o navegador, faça login no Dropbox e autorize. O terminal imprime um JSON tipo:

```json
{"access_token":"sl.B...","token_type":"bearer","refresh_token":"...","expiry":"2026-..."}
```

Copie o JSON inteiro.

### Editar `/etc/gpl-backup/rclone.conf` no VPS

```bash
sudo nano /etc/gpl-backup/rclone.conf
```

No bloco `[dropbox]`, cole o JSON em `token =`.
No bloco `[vultr]`, preencha `access_key_id` e `secret_access_key` com as **chaves novas** (rotacionadas).

Salve. Permissão deve continuar 600:

```bash
sudo chmod 600 /etc/gpl-backup/rclone.conf
```

## Testes antes de ativar

```bash
# 1. Lista pastas dentro do Dropbox (verifica token):
sudo rclone --config /etc/gpl-backup/rclone.conf lsd \
  "dropbox:Gustavo Peixoto Lima_Advocacia e Consultoria Jurídica"

# 2. Lista buckets no Vultr (verifica chaves S3):
sudo rclone --config /etc/gpl-backup/rclone.conf lsd vultr:

# 3. Dry-run de um sync (não copia nada, só mostra o que faria):
sudo rclone --config /etc/gpl-backup/rclone.conf sync --dry-run -v \
  "dropbox:Gustavo Peixoto Lima_Advocacia e Consultoria Jurídica/LIDERHUB" \
  vultr:gp-juridico-2026/LIDERHUB | head -50
```

Se todos os três OK, prosseguir.

## Ativar o agendamento diário

```bash
sudo systemctl enable --now gpl-backup.timer
systemctl list-timers gpl-backup.timer
```

Verificar que vai rodar às 02:00 do próximo dia (`NEXT` deve mostrar amanhã 02:00 ± 5 min — `RandomizedDelaySec=300` espalha a partida).

## Rodar o primeiro sync manualmente

```bash
sudo systemctl start gpl-backup.service

# Acompanhe:
journalctl -u gpl-backup.service -f
tail -f /var/log/gpl-backup/sync-$(date +%Y%m%d).log
```

## Verificação

```bash
# Tamanho/contagem no Vultr:
sudo rclone --config /etc/gpl-backup/rclone.conf size vultr:gp-juridico-2026/LIDERHUB
sudo rclone --config /etc/gpl-backup/rclone.conf size vultr:gp-juridico-2026/ARMAN

# Comparar com o Dropbox:
sudo rclone --config /etc/gpl-backup/rclone.conf size \
  "dropbox:Gustavo Peixoto Lima_Advocacia e Consultoria Jurídica/LIDERHUB"
sudo rclone --config /etc/gpl-backup/rclone.conf size \
  "dropbox:Gustavo Peixoto Lima_Advocacia e Consultoria Jurídica/ARMAN"
```

Os números devem bater (com pequena diferença se houver arquivos ignorados pelos filtros `--exclude`).

## Restauração

Para baixar uma pasta do Vultr de volta para algum lugar:

```bash
sudo rclone --config /etc/gpl-backup/rclone.conf sync \
  vultr:gp-juridico-2026/LIDERHUB \
  /caminho/restauracao/LIDERHUB
```

Com *Versioning* ativo no bucket, versões antigas dos objetos ficam acessíveis pelo console Vultr.

## Manutenção

- **Atualizar scripts**: `cd /tmp/rcv && git pull && sudo bash scripts/backup-vps/install.sh` (preserva `/etc/gpl-backup/rclone.conf`).
- **Desativar temporariamente**: `sudo systemctl disable --now gpl-backup.timer`.
- **Rotacionar chaves**: gerar novas no painel Vultr, editar `/etc/gpl-backup/rclone.conf`, **não precisa restart** (o sync sempre lê o arquivo).
- **Logs antigos**: o `sync.sh` escreve um arquivo por dia em `/var/log/gpl-backup/`. Configure `logrotate` se quiser limite de retenção.
