# Pendências e ideias

Lista do que foi adiado ou descoberto no caminho. Atualizar sempre.

## Interface (redesign em andamento)

- [ ] Página Início: Continuar jogando, Novos jogos, Suas horas e Amigos jogando
      (por enquanto com dados de exemplo, até existirem biblioteca, horas e amigos).
- [ ] Ajustar a margem do conteúdo no desktop (o círculo do menu encosta nele) e a
      coluna de amigos à direita.
- [ ] Páginas ainda inexistentes (links dão 404): `/jogos`, `/jogos/[slug]`,
      `/biblioteca`, `/perfil` (futuro `/u/[usuario]`), `/conexoes`.
- [ ] Busca do topo e sino de notificações: só visuais, sem função.
- [ ] Menu do usuário: trocar os ícones de traço por `IconePixel`.
- [ ] Remover a fonte Space Grotesk do layout se nenhum tema a usar.
- [ ] Temas extras (`data-tema`) e tela "Aparência" em Configurações.
- [ ] Ler o tema no servidor por cookie para eliminar o piscar na primeira visita em
      aparelho novo (torna o layout dinâmico; avaliar com o Cache Components).
- [ ] Em desenvolvimento, o Strict Mode pode limpar o `data-theme` do `<html>`; se o tema
      "voltar" sozinho em dev, reaplicar em `useLayoutEffect` no `ToggleTema`.
- [ ] Contraste: conferir texto e selos nos dois modos.

## Conta e login

- [ ] Login com Google e X; celular (SMS) exige provedor pago. Instagram não serve como
      login (API de uso pessoal encerrada).
- [ ] Tela de Conexões (`linkSocial`): Discord, Steam, Riot, DBD, Instagram.
- [ ] Quem entra pelo Discord não tem `username`: pedir na primeira vez.
- [ ] Traduzir as mensagens de erro do Better Auth (vêm em inglês).
- [ ] Proteger páginas no servidor (hoje só a interface esconde).
- [ ] Hosts de avatar de outros provedores no `next.config.ts` (Google, X).

## Adiado de propósito

- [ ] Agendar a atualização diária do IGDB (ver `agendamento-diario.md`)
- [ ] Busca de jogos no app com importação **sob demanda**: se o jogo
      não está no banco, buscar ao vivo no IGDB e importar o escolhido
      (`importarJogo` já existe em `src/lib/importar-jogo.ts`). Nesse
      caso a busca não pode filtrar por `total_rating_count > 0`.
- [ ] Catálogo de jogos (GameCard) em `/jogos`, com busca e filtros.

## A verificar

- [ ] Testar a fase 2 da atualização (tempos para zerar). Nos testes
      de 2026-11-28 ela alterou 0 registros porque a fase 1 já regrava
      os tempos. Forçar uma diferença de propósito para validar.
- [ ] Ler os termos do IGDB (api-docs.igdb.com) sobre armazenamento
      local e atribuição, antes de publicar o projeto.
- [ ] Uso comercial do IGDB exige parceria e atribuição visível. Se o
      projeto for monetizado, rever.
- [ ] Reduzir `SOBREPOSICAO_MS` (hoje 24 h) se a atualização diária
      ficar lenta.
- [ ] Testar o `SETUP.md` do zero no notebook (inclui as migrations de autenticação e de
      preferências).
- [ ] Atualizar as instruções do Projeto no Claude (ainda citam o nome antigo, GAMEmora,
      e a direção A).

## Dados

- [ ] Só 17,8% dos jogos (4.952 de 27.886) têm tempo para zerar no
      IGDB. Avaliar fonte complementar.
- [ ] Nota do Metacritic: sem API oficial. Opção: RAWG (plano gratuito
      não comercial, link de volta obrigatório). O IGDB já traz nota
      agregada de críticas (`criticRating`).
- [ ] "Em alta" hoje = jogo lançado no último ano com mais avaliações. Refinar quando
      houver atividade dos usuários.
- [ ] Resumos e gêneros do IGDB vêm em inglês; decidir se traduz.

## Técnico

- [ ] Migrar do Prisma 7 para o 8 quando o 8 for estável
      (guia oficial de migração do Prisma).
- [ ] Biblioteca, notas e perfil público (dependem das decisões em `design.md`).
- [ ] PWA e cards compartilháveis.
- [ ] Integrações: Steam, Riot, DBD, gacha.
