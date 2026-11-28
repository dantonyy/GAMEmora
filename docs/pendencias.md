# Pendências e ideias

Lista do que foi adiado ou descoberto no caminho. Atualizar sempre.

## Adiado de propósito

- [ ] Agendar a atualização diária do IGDB (ver `agendamento-diario.md`)
- [ ] Mostrar os jogos do banco na página inicial (GameCard e
      consulta ao banco dentro de `<Suspense>`, por causa do Cache
      Components do Next.js)
- [ ] Busca de jogos no app com importação **sob demanda**: se o jogo
      não está no banco, buscar ao vivo no IGDB e importar o escolhido
      (`importarJogo` já existe em `src/lib/importar-jogo.ts`). Nesse
      caso a busca não pode filtrar por `total_rating_count > 0`.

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

## Dados

- [ ] Só 17,8% dos jogos (4.952 de 27.886) têm tempo para zerar no
      IGDB. Avaliar fonte complementar.
- [ ] Nota do Metacritic: sem API oficial. Opção: RAWG (plano gratuito
      não comercial, link de volta obrigatório). O IGDB já traz nota
      agregada de críticas (`criticRating`).

## Técnico

- [ ] Migrar do Prisma 7 para o 8 quando o 8 for estável
      (guia oficial de migração do Prisma).
- [ ] Autenticação (Discord primeiro), depois usuários, biblioteca,
      notas, perfil público.
- [ ] PWA e cards compartilháveis.
- [ ] Integrações: Steam, Riot, DBD, gacha.
