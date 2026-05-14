# CLAUDE.md — contexto persistente para sessões futuras

Este arquivo é lido automaticamente por sessões Claude Code abertas neste repositório. Mantenha-o atualizado quando o contexto mudar.

## Sobre o projeto

`recupera-credito-vip` é uma landing page de marketing (Vite + React + TypeScript + Tailwind + shadcn-ui) para o escritório Gustavo Peixoto Lima Advocacia. Não tem backend próprio.

Stack:
- Vite 5, React 18, TypeScript 5
- shadcn-ui (Radix + Tailwind)
- React Router, React Query, react-hook-form, zod
- Gerenciador de pacotes: `bun` (há `bun.lockb`) — também há `package-lock.json` (npm como fallback)

Comandos:
- `bun install` ou `npm install`
- `bun run dev` — dev server (Vite)
- `bun run build` — build de produção
- `bun run lint` — ESLint

## Estrutura relevante

- `src/components/` — seções da landing (Hero, Stats, Expertise, etc.)
- `src/pages/` — Index e NotFound
- `casos/marcos-lopes-vieira/` — documentos de caso jurídico em markdown (não é código de app, é base de conhecimento)
- `scripts/backup/` — backup diário **Windows** (Task Scheduler + rclone) das pastas Dropbox `LIDERHUB`/`ARMAN` para Vultr S3
- `scripts/backup-vps/` — backup diário **VPS Linux** (systemd timer + rclone OAuth Dropbox) — versão preferida, substitui a do Windows

## Backup Dropbox → Vultr Object Storage

Pastas sincronizadas (Dropbox da empresa):
- `Gustavo Peixoto Lima_Advocacia e Consultoria Jurídica/LIDERHUB`
- `Gustavo Peixoto Lima_Advocacia e Consultoria Jurídica/ARMAN`

Destino: bucket Vultr `gpl-backup`, endpoint `https://atl2.vultrobjects.com`, região `atl2`. Prefixos `LIDERHUB/` e `ARMAN/`. Modo: espelho (`rclone sync`) com versioning ativo no bucket.

Agendamento: diário às 02:00 (Task Scheduler no Windows OU systemd timer no VPS).

Deploy preferido — VPS Linux:
1. SSH no VPS como root.
2. `git clone https://github.com/gplimate1970/recupera-credito-vip.git /tmp/rcv && sudo bash /tmp/rcv/scripts/backup-vps/install.sh`
3. Gerar token OAuth Dropbox em máquina com navegador (`rclone authorize "dropbox"`), colar em `/etc/gpl-backup/rclone.conf` no bloco `[dropbox]`.
4. Preencher chaves Vultr (rotacionadas) no bloco `[vultr]`.
5. `sudo systemctl enable --now gpl-backup.timer`.
6. Testar com `sudo systemctl start gpl-backup.service && journalctl -u gpl-backup -f`.

Detalhes completos em `scripts/backup-vps/README.md`.

## Infraestrutura conhecida

- **VPS de produção**: Vultr, São Paulo, IP `216.238.121.252`, usuário `root`. **Senha root foi exposta em chat — rotacionar e mover para autenticação por chave SSH.**
- **Vultr Object Storage**: endpoint `https://atl2.vultrobjects.com`, região `atl2`. **Chaves antigas (`PKRZ86JIOT6WHE...`) foram expostas em chat — devem ser rotacionadas. Novas chaves ficam apenas em `/etc/gpl-backup/rclone.conf` no VPS, modo 600.**

## Restrições do ambiente Claude Code

- Sandbox bloqueia SSH/TCP arbitrário para hosts externos. **Não consigo abrir SSH no VPS daqui** — operações no VPS dependem do usuário executar comandos lá.
- GitHub MCP está escopado apenas para `gplimate1970/recupera-credito-vip`. Outros repos do usuário (ex.: "atendimento") **não são acessíveis** desta sessão.

## Convenções

- Não commitar segredos. `.env` está no `.gitignore`. Credenciais Vultr/Dropbox vivem em `/etc/gpl-backup/rclone.conf` no VPS, modo 600.
- Branch de desenvolvimento Claude: `claude/setup-vultr-storage-uE4Mk` (PR #1 aberto como draft).
- Idioma do usuário: português brasileiro. Responder em pt-BR.
