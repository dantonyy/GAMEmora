$ErrorActionPreference = "Stop"

# Ativa o fnm (o Agendador não carrega o seu perfil do PowerShell)
fnm env --use-on-cd --shell powershell | Out-String | Invoke-Expression

$projeto = Split-Path -Parent $PSScriptRoot
Set-Location $projeto
fnm use

New-Item -ItemType Directory -Force -Path "logs" | Out-Null
$log = "logs\atualizacao-$(Get-Date -Format yyyy-MM-dd).log"

"=== Início: $(Get-Date -Format s) ===" | Tee-Object -FilePath $log -Append
pnpm exec tsx scripts/igdb-atualizar.ts *>&1 | Tee-Object -FilePath $log -Append
"=== Fim: $(Get-Date -Format s) ===" | Tee-Object -FilePath $log -Append