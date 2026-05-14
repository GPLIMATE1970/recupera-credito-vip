# Backup diário Dropbox → Vultr Object Storage

Sincronização **diária às 02:00** das pastas `LIDERHUB` e `ARMAN` (Dropbox) para o bucket Vultr `gpl-backup`, em prefixos separados (`LIDERHUB/` e `ARMAN/`). Modo espelho com `rclone sync` — exclusões locais propagam para o Vultr.

## Aviso de segurança

As chaves Vultr foram coladas em chat. **Rotacione no painel Vultr antes do uso em produção** e use o novo par no `rclone.conf`.

## Pré-requisitos no painel Vultr

1. Criar bucket `gpl-backup` na região `atl2`.
2. (Recomendado) Ativar **Versioning** no bucket — protege contra exclusão acidental no modo espelho.
3. (Recomendado) Gerar **novo par Access Key / Secret Key** e revogar o antigo.

## Instalação na máquina Windows

1. **Instalar rclone**
   - Baixar `rclone-current-windows-amd64.zip` em https://rclone.org/downloads/
   - Extrair `rclone.exe` para `C:\Tools\rclone\rclone.exe`.

2. **Criar diretório de trabalho**
   ```
   mkdir C:\Tools\gpl-backup\logs
   ```

3. **Copiar arquivos deste diretório (`scripts/backup/`) para `C:\Tools\gpl-backup\`:**
   - `rclone.conf.example` → renomear para `rclone.conf` e preencher as chaves rotacionadas.
   - `sync-gpl.cmd` → copiar como está.

4. **Teste dry-run** (não envia nada, só lista o que seria copiado/apagado):
   ```
   "C:\Tools\rclone\rclone.exe" sync ^
     "C:\Users\gusta\Dropbox\Gustavo Peixoto Lima_Advocacia e Consultoria Jurídica\LIDERHUB" ^
     vultr:gpl-backup/LIDERHUB ^
     --config C:\Tools\gpl-backup\rclone.conf ^
     --dry-run -v

   "C:\Tools\rclone\rclone.exe" sync ^
     "C:\Users\gusta\Dropbox\Gustavo Peixoto Lima_Advocacia e Consultoria Jurídica\ARMAN" ^
     vultr:gpl-backup/ARMAN ^
     --config C:\Tools\gpl-backup\rclone.conf ^
     --dry-run -v
   ```

5. **Primeiro sync real** (manual):
   ```
   C:\Tools\gpl-backup\sync-gpl.cmd
   ```
   Conferir `C:\Tools\gpl-backup\logs\sync-AAAAMMDD.log`.

6. **Agendar diário 02:00** (cmd.exe como Administrador):
   ```
   schtasks /Create /SC DAILY /ST 02:00 /TN "GPL Backup Vultr" ^
     /TR "C:\Tools\gpl-backup\sync-gpl.cmd" ^
     /RL HIGHEST /F
   ```

7. **Verificar agendamento**:
   ```
   schtasks /Query /TN "GPL Backup Vultr" /V /FO LIST
   ```

## Verificação end-to-end

- Listar conteúdo no Vultr:
  ```
  "C:\Tools\rclone\rclone.exe" ls vultr:gpl-backup/LIDERHUB --config C:\Tools\gpl-backup\rclone.conf | more
  "C:\Tools\rclone\rclone.exe" ls vultr:gpl-backup/ARMAN    --config C:\Tools\gpl-backup\rclone.conf | more
  ```

- Comparar tamanhos com as pastas locais:
  ```
  "C:\Tools\rclone\rclone.exe" size vultr:gpl-backup/LIDERHUB --config C:\Tools\gpl-backup\rclone.conf
  "C:\Tools\rclone\rclone.exe" size vultr:gpl-backup/ARMAN    --config C:\Tools\gpl-backup\rclone.conf
  ```

- Forçar a execução agendada para teste:
  ```
  schtasks /Run /TN "GPL Backup Vultr"
  ```

## Restauração

Para baixar uma pasta do Vultr de volta, inverter origem/destino:

```
"C:\Tools\rclone\rclone.exe" sync ^
  vultr:gpl-backup/LIDERHUB ^
  "C:\Users\gusta\Dropbox\Gustavo Peixoto Lima_Advocacia e Consultoria Jurídica\LIDERHUB" ^
  --config C:\Tools\gpl-backup\rclone.conf
```

Com **Versioning** ativo no bucket, versões antigas dos objetos ficam acessíveis pelo console Vultr.

## Operação

- **Logs**: `C:\Tools\gpl-backup\logs\sync-AAAAMMDD.log` — um por dia, com seções `--- Syncing LIDERHUB ---` e `--- Syncing ARMAN ---`.
- **Adicionar outra pasta**: editar `sync-gpl.cmd` e incluir o nome novo na linha `for %%F in (LIDERHUB ARMAN) do (`.
- **Custos Vultr**: cobrança por GB armazenado + egress. Conferir painel após o primeiro sync.
- **Dependência do cliente Dropbox**: o sync lê a cópia local mantida pelo Dropbox. Manter o cliente Dropbox sempre rodando para que o estado local esteja atualizado às 02:00.
