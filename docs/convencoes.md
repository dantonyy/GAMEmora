# Convenções do projeto

## Idiomas (i18n)

- Biblioteca: next-intl, idioma na URL (`/pt-BR/...`, `/en/...`). Idioma padrão: pt-BR.
- Texto visível ao usuário **nunca** fica escrito direto no código: entra em
  `messages/pt-BR.json` e `messages/en.json`, com as **mesmas chaves** nos dois arquivos.
- Componentes de navegador: `useTranslations("Grupo")`. Páginas e layouts (servidor):
  `getTranslations("Grupo")`.
- Links e navegação: usar `Link`, `useRouter` e `usePathname` de `@/i18n/navigation`
  (não os do Next), para preservar o idioma.
- Idiomas aceitos: `src/i18n/routing.ts`. O seletor de idioma lista os de `routing.locales`.

## Interface

- Mobile primeiro. Classes base para celular e `md:` para telas largas; todo componente
  novo já nasce responsivo.
- **Nada de cor ou tamanho fixo nos componentes** (`bg-[#8b5cf6]`, `rounded-[24px]` etc.).
  Tudo vem das variáveis de `src/app/globals.css`, para o modo claro/escuro e os temas
  futuros funcionarem sem mexer em componente:
  - cores: `bg-fundo`, `bg-cartao`, `bg-cartao-2`, `border-borda`, `text-texto`,
    `text-texto-suave`, `bg-primaria`, `text-primaria-clara`, `text-sobre-primaria`,
    `bg-destaque`, `bg-amarelo`, `text-tinta` (texto sobre amarelo ou branco), `text-nota`;
  - forma: `rounded-cartao`, `shadow-suave`, classe `caixa-pixel` (borda pixel);
  - fonte dos títulos: `font-display` (pixel, só peso normal).
- Ícones: `IconePixel` (`src/components/IconePixel.tsx`), grades de "#" que viram SVG com
  `currentColor`. Novo ícone = nova grade lá.
- Selo de nota: `ChipNota`.

## Tema e preferências

- Modo claro/escuro: atributo `data-theme` no `<html>`, escolha em `localStorage`
  (`tema`). Sem escolha, vale o tema do sistema.
- O script que aplica o tema antes da página aparecer usa `ScriptInline`
  (`src/components/ScriptInline.tsx`), por causa do aviso do React 19 sobre `<script>`.
- Com login, idioma e modo são salvos na conta (`user.idioma`, `user.modo`) ao mudar e
  aplicados uma vez por login (`SincronizarPreferencias`).
- Tema futuro (identidade visual): atributo `data-tema` com variáveis próprias.

## Banco de dados (Prisma 7)

- Alterou o `schema.prisma`: `pnpm exec prisma migrate dev --name descricao` e depois
  `pnpm exec prisma generate --no-hints`.
- Nomes técnicos: banco `memorycard`, usuário `memorycard_user`.
- Consultas ao banco das telas ficam em `src/lib/` (ex.: `jogos.ts`). Com Cache Components,
  leitura de banco ou `fetch` sem cache fica dentro de `<Suspense>` ou usa `'use cache'`
  (com `cacheLife`).
- Capas de jogos: URL do IGDB montada por `urlCapa()`; o host `images.igdb.com` está
  liberado no `next.config.ts`.

## Autenticação (Better Auth)

- Formas de entrar: e-mail e senha, nome de usuário, Discord. Planejadas: Google, X, celular.
- Vínculo automático de contas está **desligado** (`disableImplicitLinking`): vincular um
  provedor novo só pela tela de Conexões, com a pessoa logada.
- `username` é guardado em minúsculas; `displayUsername` guarda como a pessoa escreveu.
- Campos extras do usuário (`idioma`, `modo`) são declarados em `user.additionalFields`
  (`src/lib/auth.ts`) e inferidos no cliente (`src/lib/auth-client.ts`).

## Git

- Commits no padrão Conventional Commits (`feat`, `fix`, `docs`, `chore`, `refactor`),
  em português, com mensagem curta.
- Nunca commitar segredos. Antes de `git add .`: `git status` e conferir que o `.env`
  não está na lista; o `.env.example` só leva valores de mentira.
- Terminar o dia com commit e push; começar com `git pull` e `pnpm install`.
