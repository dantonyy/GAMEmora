# Configuração do ambiente (Memory Card)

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
CREATE ROLE memorycard_user WITH LOGIN;
```

```
\password memorycard_user
```

```sql
CREATE DATABASE memorycard OWNER memorycard_user;
```

```sql
ALTER ROLE memorycard_user CREATEDB;
```

O `CREATEDB` é necessário porque o Prisma cria um banco temporário
ao gerar migrations.

```
\q
```

Use uma senha só com letras e números (símbolos quebram a URL de conexão).

## 5. Projeto

```powershell
mkdir C:\Users\danto\dev
cd C:\Users\danto\dev
git clone https://github.com/dantonyy/Memory-Card memory-card
cd memory-card
pnpm install
code .
```

Ao abrir o VS Code, aceite instalar as extensões recomendadas
e confie na pasta ("Trust").

## 6. Variáveis de ambiente

```powershell
Copy-Item .env.example .env
code .env
```

Edite o `.env` e troque `password` pela senha do `memorycard_user`.
O `.env` nunca vai para o Git.

Depois, crie as tabelas e gere o cliente do Prisma:

```powershell
pnpm exec prisma migrate deploy
pnpm exec prisma generate --no-hints
```

Preencher também no `.env` as credenciais do IGDB (o mesmo aplicativo do
Twitch pode ser usado nos dois computadores):

```
TWITCH_CLIENT_ID="..."
TWITCH_CLIENT_SECRET="..."
```

> Regra de ouro do Prisma 7: o `generate` **não** roda sozinho depois de uma migration.
> Sempre que o `schema.prisma` mudar (ou após um `git pull` que traga migrations novas),
> rode `pnpm exec prisma migrate deploy` e depois `pnpm exec prisma generate --no-hints`.
> Ao criar uma migration nova no seu computador, use `pnpm exec prisma migrate dev --name nome`
> seguido do `generate`.

### Login (Better Auth e Discord)

Acrescente no `.env`:

```
BETTER_AUTH_SECRET="..."
BETTER_AUTH_URL="http://localhost:3000"
DISCORD_CLIENT_ID="..."
DISCORD_CLIENT_SECRET="..."
```

- `BETTER_AUTH_SECRET`: gere **uma chave nova em cada computador** com
  `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
  e copie direto para o `.env` (nunca para o chat nem para o Git).
- `DISCORD_CLIENT_ID` e `DISCORD_CLIENT_SECRET`: do aplicativo "Memory Card" em
  https://discord.com/developers/applications (aba OAuth2). O mesmo aplicativo serve nos
  dois computadores, porque o endereço de retorno é o mesmo
  (`http://localhost:3000/api/auth/callback/discord`, já cadastrado em Redirects).
- Os segredos ficam só no `.env`. Copie-os de um computador para o outro por um meio
  seguro (gerenciador de senhas), nunca pelo repositório.

### Dados dos jogos

O banco criado pelas migrations começa vazio. Importar o catálogo
(cerca de 28 mil jogos, alguns minutos):

```powershell
pnpm exec tsx scripts/igdb-importar-tudo.ts
```

Se for interrompido, rodar de novo continua de onde parou.
Para atualizar depois: `pnpm exec tsx scripts/igdb-atualizar.ts`.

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
