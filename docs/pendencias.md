# Pendências e ideias

Lista do que foi adiado ou descoberto no caminho. Atualizar sempre.

## Próximo (em ordem)

1. Migration: status `PAUSED`, `timesCompleted`, origem das horas e marca de estimativa.
2. Registrar as atividades ao salvar + página do jogo com "Adicionar à biblioteca".
3. Biblioteca e Perfil.
4. Importação da Steam.
5. Listas e favoritos.
6. Posts e comunidade.

## Biblioteca, seguidores e atividade (em andamento)

- [x] Tabelas `LibraryEntry` e `Follow` (migration `biblioteca_e_seguidores`).
- [x] Consultas em `src/lib/biblioteca.ts` e as seções de Início (Continuar jogando,
      Suas horas, Atividade de amigos) lendo do banco, com estado vazio.
- [x] Tabela `Activity` (migration `atividades`) e "Atividade de amigos" no Início.
- [x] Scripts de dados de teste **só para desenvolvimento**, com o usuário `danto_user`:
      `pnpm exec tsx scripts/dev-biblioteca.ts danto_user` e
      `pnpm exec tsx scripts/dev-amigos.ts danto_user` (recriam as atividades de teste).
- [ ] **Migration "pausado e horas":** `PAUSED` em `LibraryStatus`; `timesCompleted Int
    @default(0)` (quantas vezes zerou, para o "rejogando"); `playtimeSource` (MANUAL,
      STEAM) e `playtimeIsEstimate Boolean`. Ao adicionar `PAUSED`, incluir a frase em
      `Inicio.atividade.status` nos dois idiomas e a ação no `AtividadeDeAmigos`, e
      rodar `prisma generate` e **reiniciar o `pnpm dev`**.
- [ ] Horas opcionais: "Suas horas" soma só quem tem horas e avisa quantos jogos estão
      sem; mostrar "~" nas estimativas. Nunca somar horas da Steam com as manuais.
- [ ] Cronômetro "Estou jogando agora" (soma o tempo jogado a partir do Memory Card, bom
      para celular e gacha).
- [ ] Jogos de serviço contínuo: mostrar "jogando desde <ano>" no lugar das horas.
- [ ] **Registrar as atividades de verdade** ao salvar: `LIBRARY_ADDED` (jogo entra na
      biblioteca), `STATUS_CHANGED` (status muda), `RATED` (nota dada ou alterada) e
      `FOLLOWED` (passou a seguir). Hoje só o script de teste cria atividades, então sem isso
      o feed fica vazio no uso real. Fazer na mesma transação da alteração.
- [ ] Atividade: link "Ver tudo" (página com a lista completa e paginação).
- [ ] Atividade: decidir se mudar a nota várias vezes seguidas gera vários eventos (sugestão:
      juntar os do mesmo jogo em poucos minutos).
- [ ] Ações de salvar: validar nota de 0 a 100 em décimos (múltiplos de 5), e não deixar
      alguém seguir a si mesmo (o banco não impõe isso).
- [ ] Atualizar `statusChangedAt` sempre que o status de um jogo mudar.
- [ ] Página do jogo com "Adicionar à biblioteca" (status, nota, horas com origem).
- [ ] Nota separada de review em texto e de tags pessoais (colunas opcionais depois).

## Integrações

- [ ] **Steam (primeira):** login com a conta Steam (só nos entrega o ID), importar jogos e
      horas pela `GetOwnedGames`. Exige perfil com "detalhes dos jogos" público (o tempo
      total também pode estar escondido): tela que explica isso. Ligar o jogo da Steam ao
      do IGDB (provavelmente pelo `external_games` do IGDB; verificar). A chave da API da
      Steam vai só no `.env`, nunca no chat nem no Git.
- [ ] **Epic:** sem API oficial para a biblioteca (verificado em 2026-12-03). Só link de
      identidade e cadastro manual. Não guardar token de conta em interface não oficial.
      Reavaliar se a Epic abrir uma API.
- [ ] Riot (LoL, VALORANT): exige registrar o produto e seguir as políticas da Riot.
- [ ] Gacha por arquivo (padrão UIGF) em vez de scraping ou captura de token. Só depois da
      base social.
- [ ] Twitch e Discord (conexões); Instagram e Facebook só como link e destino de
      compartilhamento.
- [ ] Tela de Conexões separando identidade, dados e destinos de compartilhamento.
- [ ] Tabelas `ExternalAccount` (tokens criptografados, escopos mínimos, revogação) e
      `IntegrationSync` (quando sincronizou, quantos registros, erro) antes da primeira
      integração.

## Perfil e listas

- [ ] Perfil híbrido: vitrine (3 a 5 favoritos, "jogo que representa você", gêneros e
      plataformas) e estatísticas.
- [ ] Listas personalizadas (nome, descrição, capa, jogos com ordem, pública ou privada,
      compartilhável).
- [ ] Privacidade por seção (público, só seguidores, privado) e preferência de quais tipos
      de atividade aparecem no feed.
- [ ] Retrospectiva anual e compatibilidade entre jogadores (só com dado acumulado).

## Comunidade (posts e fórum por jogo)

Ver `visao.md`. Ordem sugerida:

- [ ] Posts v1: tipos conquista, resultado de partida, gacha e discussão; formulário manual;
      fórum do jogo; feed; página pública do post. Entra o tipo `POSTED` em `Activity`.
- [ ] Regra "meio a meio": **Ajuda e dúvidas** aberta a qualquer pessoa logada; as outras
      categorias só com o jogo na biblioteca como Jogando, Pausado, Zerado ou Abandonado
      (conferir no servidor). Selo "tem o jogo" e "zerou" no perfil e nos posts.
      Definir o que acontece com posts antigos se a pessoa voltar o jogo para "Quero jogar"
      (sugestão: ficam).
- [ ] Entidade `Community` ligada ao jogo (no começo, uma por jogo), para depois ter
      categorias, fixados, moderação e busca.
- [ ] Faixa de posts no Início (com a alternativa "em alta na comunidade" para quem não
      segue ninguém).
- [ ] Card de compartilhar: imagem gerada pelo Next (`ImageResponse`), botão de compartilhar
      do celular, links para WhatsApp, X e Telegram e download para o Instagram.
- [ ] Comentários em árvore e reações; spoilers e versão do jogo nos posts.
- [ ] Guias (fixar), pedidos de ajuda (marcar resolvido), curiosidades, enquetes.
- [ ] Moderação: denunciar, remover, limite de postagens contra spam. Termos de uso e
      política de privacidade antes de abrir ao público.
- [ ] Upload de imagens pelos usuários (armazenamento e moderação de imagem).
- [ ] Integrações (Riot, Steam) preenchendo posts automaticamente.

## Interface (redesign em andamento)

- [ ] **Carrossel de banners no Início** no lugar do "Em alta" único. Slides: Em alta,
      Acabou de sair, Clássico do dia; depois post da comunidade, recomendado para você e
      avisos do Memory Card. Pontinhos em pixel, troca automática que pausa ao passar o
      mouse, arrastar no celular, respeitar "reduzir movimento".
- [ ] Menu: variante opcional com o item ativo num quadrado pixel (como opção de tema).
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
- [ ] Quem entra pelo Discord não tem `username`: pedir na primeira vez.
- [ ] Traduzir as mensagens de erro do Better Auth (vêm em inglês).
- [ ] Proteger páginas no servidor (hoje só a interface esconde).
- [ ] Hosts de avatar de outros provedores no `next.config.ts` (Google, X).
- [ ] LGPD antes de abrir ao público: consentimento, exportar e excluir os dados da conta.

## Adiado de propósito

- [ ] Agendar a atualização diária do IGDB (ver `agendamento-diario.md`)
- [ ] Busca de jogos no app com importação **sob demanda**: se o jogo
      não está no banco, buscar ao vivo no IGDB e importar o escolhido
      (`importarJogo` já existe em `src/lib/importar-jogo.ts`). Nesse
      caso a busca não pode filtrar por `total_rating_count > 0`.
- [ ] Catálogo de jogos (GameCard) em `/jogos`, com busca e filtros.
- [ ] Tabela de sessões de jogo (`GameSession`): só quando uma integração trouxer sessões
      reais. Hoje `LibraryEntry` com horas e datas basta.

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
      preferências, biblioteca e atividades).
- [ ] Atualizar as instruções do Projeto no Claude (ainda citam o nome antigo, GAMEmora,
      e a direção A).
- [ ] Os números de mercado e detalhes de APIs que vieram de uma conversa com o ChatGPT não
      foram conferidos; ler a documentação oficial antes de decisões caras (Riot, UIGF).

## Dados

- [ ] Só 17,8% dos jogos (4.952 de 27.886) têm tempo para zerar no
      IGDB. Avaliar fonte complementar. Isso limita o "progresso" de Continuar jogando,
      que é calculado a partir do tempo para zerar.
- [ ] Nota do Metacritic: sem API oficial. Opção: RAWG (plano gratuito
      não comercial, link de volta obrigatório). O IGDB já traz nota
      agregada de críticas (`criticRating`). Mostrar notas externas separadas da nota da
      comunidade do Memory Card, cada uma com a fonte.
- [ ] "Em alta" hoje = jogo lançado no último ano com mais avaliações. Refinar quando
      houver atividade dos usuários.
- [ ] Resumos e gêneros do IGDB vêm em inglês; decidir se traduz.

## Técnico

- [ ] Migrar do Prisma 7 para o 8 quando o 8 for estável
      (guia oficial de migração do Prisma).
- [ ] Perfil público (depende da decisão da URL em `design.md`).
- [ ] PWA e cards compartilháveis.
