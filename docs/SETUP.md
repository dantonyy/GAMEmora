# Configuração do ambiente (GAMEmora)

Roteiro para preparar um computador novo (Windows). Última revisão: 2026-11-28.

## 1. Programas

Instale, nesta ordem:

1. **Git**: https://git-scm.com/download/win (opções padrão)
2. **VS Code**: https://code.visualstudio.com
3. **fnm** (gerenciador do Node), no PowerShell:
   ```powershell
   winget install Schniz.fnm
   ```
   Feche e reabra o PowerShell.
4. **PostgreSQL 19**: https://www.postgresql.org/download/windows/
   - Instalador da EDB, mesma versão major (19).
   - Guarde a senha do usuário `postgres`.
   - Pode cancelar o Stack Builder no final.

## 2. Configurar o Git

```powershell
git config --global user.name "SEU NOME"
git config --global user.email "SEU EMAIL"
git config --global init.defaultBranch main
```

## 3. Node.js e pnpm

Ativar o fnm no PowerShell (uma vez):

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
New-Item -Path $PROFILE -ItemType File -Force
Add-Content $PROFILE 'fnm env --use-on-cd --shell powershell | Out-String | Invoke-Expression'
```

Feche e reabra o PowerShell, e então:

```powershell
fnm install --lts
fnm default lts-latest
npm install -g pnpm
```

Conferir: `node --version` (26.x) e `pnpm --version`.

## 4. Banco de dados

Abrir o console do Postgres:

```powershell
& "C:\Program Files\PostgreSQL\19\bin\psql.exe" -U postgres -h localhost
```

Dentro dele (os comandos com `\` não levam `;`):

```sql
CREATE ROLE gamemora_user WITH LOGIN;
```

```
\password gamemora_user
```

```sql
CREATE DATABASE gamemora OWNER gamemora_user;
```

```
\q
```

Use uma senha só com letras e números (símbolos quebram a URL de conexão).

## 5. Projeto

```powershell
mkdir C:\Users\SEU_USUARIO\dev
cd C:\Users\SEU_USUARIO\dev
git clone https://github.com/dantonyy/GAMEmora.git gamemora
cd gamemora
pnpm install
code .
```

Ao abrir o VS Code, aceite instalar as extensões recomendadas
e confie na pasta ("Trust").

## 6. Variáveis de ambiente

(A preencher quando o arquivo `.env.example` existir.)

## 7. Rodar

```powershell
pnpm dev
```

Abrir http://localhost:3000.

## Rotina diária entre os dois computadores

Ao começar:

```powershell
git pull
pnpm install
```

Ao terminar:

```powershell
git add .
git commit -m "tipo: descrição"
git push
```

Nunca deixe o dia terminar com alterações sem commit e push.
