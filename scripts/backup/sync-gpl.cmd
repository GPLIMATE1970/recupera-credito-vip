@echo off
REM ============================================================
REM  Backup diario das pastas LIDERHUB e ARMAN para Vultr Object Storage
REM  Modo: espelho (rclone sync) - exclusoes locais propagam para o Vultr
REM  Agendado via Task Scheduler (ver INSTRUCTIONS.md)
REM ============================================================

setlocal EnableDelayedExpansion

set "RCLONE=C:\Tools\rclone\rclone.exe"
set "CONF=C:\Tools\gpl-backup\rclone.conf"
set "BASE=C:\Users\gusta\Dropbox\Gustavo Peixoto Lima_Advocacia e Consultoria Juridica"
set "BUCKET=vultr:gpl-backup"
set "LOGDIR=C:\Tools\gpl-backup\logs"

if not exist "%LOGDIR%" mkdir "%LOGDIR%"
set "STAMP=%date:~-4%%date:~3,2%%date:~0,2%"
set "LOG=%LOGDIR%\sync-%STAMP%.log"

echo === Sync started %date% %time% === >> "%LOG%"

for %%F in (LIDERHUB ARMAN) do (
  echo --- Syncing %%F --- >> "%LOG%"
  "%RCLONE%" sync "%BASE%\%%F" "%BUCKET%/%%F" ^
    --config "%CONF%" ^
    --transfers 8 ^
    --checkers 16 ^
    --retries 3 ^
    --low-level-retries 10 ^
    --fast-list ^
    --exclude ".dropbox" ^
    --exclude ".dropbox.attr" ^
    --exclude ".dropbox.cache/**" ^
    --exclude "Thumbs.db" ^
    --exclude "desktop.ini" ^
    --exclude "~$*" ^
    --log-file "%LOG%" ^
    --log-level INFO
  echo --- Done %%F (exit=!errorlevel!) --- >> "%LOG%"
)

echo === Sync finished %date% %time% === >> "%LOG%"
endlocal
