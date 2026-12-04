# Pendências do Memory Card

Última revisão: 2026-12-04.

Lista viva do que falta fazer, do que foi adiado de propósito e do que precisa ser
verificado. O que foi concluído sai daqui e fica registrado em `visao.md` (decisões) e
`design.md` (telas).

## Próximos passos (ordem sugerida)

1. Perfil (`/u/[usuario]`) e seguir pessoas
2. Registrar as atividades que faltam (`RATED`, `FOLLOWED`)
3. Listas e jogos favoritos
4. Posts e comunidade (fórum por jogo)
5. Depois: Riot, retrospectiva, compatibilidade e demais integrações

## Já feito (resumo, para referência)

- Login (e-mail e senha, nome de usuário, Discord), preferências de idioma e tema na conta
- Banco: status Pausado, contagem de vezes que zerou, origem das horas
  (`playtimeSource`: MANUAL ou STEAM) e marca de estimativa (`playtimeIsEstimate`)
- Atividades `LIBRARY_ADDED` e `STATUS_CHANGED` registradas por `definirStatus`
- Página do jogo com o cartão "Na sua biblioteca" (status, nota em estrelas e horas)
- Biblioteca com filtros, 7 ordenações, selo de status clicável, horas e nota
- Sexto status "Na estante"; nota em estrelas de 0,5 a 5 (campo `rating`, estrela = 20)
- Steam: vincular por OpenID, importar biblioteca e horas (`ExternalAccount`; usamos
  `lastSyncedAt`, a tabela `IntegrationSync` não foi criada)
- Página Conexões; vincular e desvincular Discord
- Catálogo `/jogos` com busca, 6 ordenações, 5 filtros e paginação
- Busca global no topo (jogos e páginas)
- Início: Em alta, Novos jogos, Continuar jogando, Suas horas, Atividade de amigos

## Atividade e Início

- [ ] Registrar `RATED` (ao dar nota) e `FOLLOWED` (ao seguir alguém)
- [ ] Decidir: mudar a nota várias vezes gera vários eventos ou um só (juntar eventos
      próximos)?
- [ ] Botão "Ver tudo" na Atividade de amigos
- [ ] Faixa de posts de quem você segue (depende da comunidade)
- [ ] Transformar o "Em alta" em carrossel de banners
- [ ] "Continuar jogando" só mostra jogos com status Jogando; os importados da Steam são
      Na estante. Avaliar um atalho para promover jogos importados com horas recentes
- [ ] Sino de notificações ainda é só visual

## Perfil e pessoas

- [ ] Página `/perfil` (hoje dá 404) e depois `/u/[usuario]`; decidir a URL final
- [ ] Vitrine visual (favoritos, "jogo que representa você") com estatísticas embaixo
- [ ] Seguir e deixar de seguir (mão única, sem aprovação)
- [ ] Incluir Perfil e pessoas na busca global quando existirem
- [ ] Campo `@instagram` no perfil (só um link, sem verificação)
- [ ] Privacidade da atividade e do perfil (o campo `isPublic` já existe; falta a tela)

## Comunidade

- [ ] Fórum por jogo (leitura aberta; regra "meio a meio")
- [ ] Tipos de post: resultado de partida, gacha, conquista, discussão
- [ ] Página pública do post com imagem de pré-visualização e botão de compartilhar
- [ ] Moderação (denunciar, remover, limite contra spam) e termos de uso antes de abrir
      ao público

## Biblioteca e jogos

- [ ] Paginação na Biblioteca (hoje renderiza tudo; pesa com bibliotecas grandes)
- [ ] Seleção de mais de um gênero nos filtros de `/jogos`
- [ ] Traduzir gêneros e resumos dos jogos (os resumos ainda vêm em inglês)
- [ ] Importar sob demanda um jogo que falta no catálogo (do IGDB), inclusive durante a
      importação da Steam pelo site. Leva ~2 a 3 s por jogo, então precisa de barra de
      progresso ou execução em segundo plano
- [ ] Os 15 itens da Steam sem correspondência no IGDB são betas, demos e servidores de
      teste; ficam de fora de propósito
- [ ] Listas personalizadas e favoritos
- [ ] Review em texto e tags pessoais (separados da nota)

## Busca

- [ ] Limitar a taxa de chamadas de `/api/busca`
- [ ] Busca tolerante a erros de digitação e sem diferenciar acentos (extensão `pg_trgm`
      e índice no nome dos jogos)

## Integrações

- [ ] Discord: mostrar nome e foto em Conexões
- [ ] "Entrar com a Steam" (só para contas já vinculadas)
- [ ] Login com Google (só como opção de entrada)
- [ ] Battle.net (verificar se o Generic OAuth do Better Auth atende) e Riot, depois
- [ ] Horas de jogos que não têm API (miHoYo, Epic): seguem manuais, com a marca de
      estimativa. Não existe API pública de horas para a miHoYo
- [ ] Histórico de gacha por arquivo UIGF enviado pela pessoa (sem cookie nem login)
- [ ] Histórico de partidas (LoL, Dead by Daylight)
- [ ] Cronômetro "Estou jogando agora" e "jogando desde 2021" para jogos de serviço

## Conta e login

- [ ] Recuperar senha por e-mail (precisa de um serviço de e-mail)
- [ ] Verificação de e-mail
- [ ] Excluir conta e exportar os meus dados

## Adiado de propósito

- Agendamento diário da atualização do IGDB: documentado em `agendamento-diario.md`,
  adiado até o app ter uso real
- Migração para Prisma 8, quando for estável
- Upload de imagens pelos usuários (exige armazenamento e moderação)
- Retrospectiva anual e compatibilidade entre jogadores (precisam de dado acumulado)
- PWA completo (instalável, ícones, funcionamento offline básico)

## A verificar

- [ ] Testar o `SETUP.md` do zero no notebook (clonar, instalar, banco, `.env`, importar)
- [ ] Atualizar as instruções do Claude Project: ainda falam em GAMEmora e direção A.
      Incluir a regra "abrir os arquivos no VS Code" e a preferência de commits sem
      atribuição
- [ ] Aviso de CRLF do Git no Windows: avaliar um `.gitattributes`
- [ ] Aviso de proporção de imagem no console (cosmético)

## Dados e técnico

- [ ] Atualizar o comentário do campo `rating` em `prisma/schema.prisma`: ainda diz
      "0 a 100 em décimos (85 = 8,5)"; agora é em estrelas (estrela = 20, meia = 10)
- Scripts em `scripts/` (todos rodam com `pnpm exec tsx scripts/<nome>.ts`):
  - `igdb-importar-tudo.ts`: importação completa do catálogo
  - `igdb-steam-appids.ts`: preenche o `steamAppId` dos jogos. Rodar **depois** de
    importar os jogos; precisa de `STEAM_API_KEY` no `.env`
  - `steam-faltantes.ts`: lista o que a Steam tem e o catálogo não
  - `steam-importar-faltantes.ts`: importa esses jogos do IGDB para o catálogo
  - `steam-explorar.ts`: exploração da API da Steam (uso de desenvolvimento)
- Todo comando do Prisma precisa de `--config prisma7.config.ts`; depois de `generate`,
  reinicie o `pnpm dev`
- Leituras do banco ficam dentro de `<Suspense>` (Cache Components)
