# Pendências e ideias

Lista do que foi adiado ou descoberto no caminho. Atualizar sempre.

## Biblioteca e seguidores (em andamento)

- [ ] Tabelas `LibraryEntry` e `Follow` (migration `biblioteca_e_seguidores`).
- [ ] Consultas em `src/lib/biblioteca.ts` e as seções de Início (Continuar jogando,
      Suas horas, Amigos jogando) lendo do banco, com estado vazio.
- [ ] Script de dados de teste **só para desenvolvimento** (jogos na biblioteca e
      usuários de teste que você segue).
- [ ] Ações de salvar: validar nota de 0 a 100 em décimos (múltiplos de 5), e não deixar
      alguém seguir a si mesmo (o banco não impõe isso).
- [ ] Atualizar `statusChangedAt` sempre que o status de um jogo mudar.
- [ ] Página do jogo com "Adicionar à biblioteca" (status, nota, horas jogadas).
- [ ] Horas jogadas: por enquanto informadas à mão; integrações (Steam etc.) preencherão.

## Comunidade (posts e fórum por jogo)

Ver `visao.md`. Ordem sugerida:

- [ ] Posts v1: tipos conquista, resultado de partida, gacha e discussão; formulário manual;
      fórum do jogo; feed; página pública do post.
- [ ] Regra: publicar só com o jogo na biblioteca como Jogando, Zerado ou Abandonado
      (conferir no servidor). Definir o que acontece com posts antigos se a pessoa
      voltar o jogo para "Quero jogar" (sugestão: ficam).
- [ ] Faixa de posts no Início (com a alternativa "em alta na comunidade" para quem não
      segue ninguém).
- [ ] Card de compartilhar: imagem gerada pelo Next (`ImageResponse`), botão de compartilhar
      do celular, links para WhatsApp, X e Telegram e download para o Instagram.
- [ ] Comentários em árvore e reações.
- [ ] Guias (fixar), pedidos de ajuda (marcar resolvido), curiosidades.
- [ ] Moderação: denunciar, remover, limite de postagens contra spam. Termos de uso e
      política de privacidade antes de abrir ao público.
- [ ] Upload de imagens pelos usuários (armazenamento e moderação de imagem).
- [ ] Integrações (Riot, Steam) preenchendo posts automaticamente.

## Interface (redesign em andamento)

- [ ] Ajustar a margem do conteúdo no desktop (o círculo do menu encosta nele).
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
- [ ] Testar o `SETUP.md` do zero no notebook (inclui as migrations de autenticação,
      preferências e biblioteca).
- [ ] Atualizar as instruções do Projeto no Claude (ainda citam o nome antigo, GAMEmora,
      e a direção A).

## Dados

- [ ] Só 17,8% dos jogos (4.952 de 27.886) têm tempo para zerar no
      IGDB. Avaliar fonte complementar. Isso limita o "progresso" de Continuar jogando,
      que é calculado a partir do tempo para zerar.
- [ ] Nota do Metacritic: sem API oficial. Opção: RAWG (plano gratuito
      não comercial, link de volta obrigatório). O IGDB já traz nota
      agregada de críticas (`criticRating`).
- [ ] "Em alta" hoje = jogo lançado no último ano com mais avaliações. Refinar quando
      houver atividade dos usuários.
- [ ] Resumos e gêneros do IGDB vêm em inglês; decidir se traduz.

## Técnico

- [ ] Migrar do Prisma 7 para o 8 quando o 8 for estável
      (guia oficial de migração do Prisma).
- [ ] Perfil público (depende da decisão da URL em `design.md`).
- [ ] PWA e cards compartilháveis.
- [ ] Integrações: Steam, Riot, DBD, gacha.
