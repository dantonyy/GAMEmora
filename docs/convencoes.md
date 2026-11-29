# Convenções do projeto

## Idiomas (i18n)

- Biblioteca: next-intl, idioma na URL (`/pt-BR/...`, `/en/...`). Idioma padrão: pt-BR.
- Texto visível ao usuário **nunca** fica escrito direto no código: entra em
  `messages/pt-BR.json` e `messages/en.json`, com as **mesmas chaves** nos dois arquivos.
- Componentes de navegador: `useTranslations("Grupo")`. Páginas e layouts (servidor):
  `getTranslations("Grupo")`.
- Links e navegação: usar `Link`, `useRouter` e `usePathname` de `@/i18n/navigation`
  (não os do Next), para preservar o idioma.
- Idiomas aceitos: `src/i18n/routing.ts`.

## Interface

- Mobile primeiro. Classes base para celular e `md:` para telas largas; todo componente
  novo já nasce responsivo.
- Cores e fontes vêm do tema em `src/app/globals.css` (`bg-fundo`, `bg-cartao`,
  `border-borda`, `text-texto`, `bg-primaria`, `font-display`...).
- Direção visual: escuro e vibrante (direção A dos protótipos).

## Banco de dados (Prisma 7)

- Alterou o `schema.prisma`: `pnpm exec prisma migrate dev --name descricao` e depois
  `pnpm exec prisma generate --no-hints`.
- Nomes técnicos: banco `memorycard`, usuário `memorycard_user`.

## Autenticação (Better Auth)

- Formas de entrar: e-mail e senha, nome de usuário, Discord. Planejadas: Google, X, celular.
- Vínculo automático de contas está **desligado** (`disableImplicitLinking`): vincular um
  provedor novo só pela tela de Conexões, com a pessoa logada.
- `username` é guardado em minúsculas; `displayUsername` guarda como a pessoa escreveu.

## Git

- Commits no padrão Conventional Commits (`feat`, `fix`, `docs`, `chore`, `refactor`),
  em português, com mensagem curta.
- Nunca commitar segredos. Antes de `git add .`: `git status` e conferir que o `.env`
  não está na lista; o `.env.example` só leva valores de mentira.
- Terminar o dia com commit e push; começar com `git pull` e `pnpm install`.
