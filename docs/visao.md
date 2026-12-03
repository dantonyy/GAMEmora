# Memory Card: Visão do projeto

## Objetivo

Rede social sobre jogos, feita como projeto pessoal e de treino
nas tecnologias Next.js, React, TypeScript e PostgreSQL.

O app é **social** (seguir pessoas, feed, comunidade por jogo), não um diário pessoal.

## Escopo do MVP (primeira versão)

- Criar conta e fazer login (e-mail e senha, nome de usuário, Discord)
- Buscar jogos e importar de uma API externa (IGDB)
- Biblioteca pessoal com 4 status: Quero jogar, Jogando, Zerado, Abandonado
- Dar nota aos jogos (de 0 a 10, com meio ponto) e registrar horas jogadas
- Seguir outras pessoas (sem aprovação)
- Perfil público com a biblioteca e as notas
- Página Início com destaque, atividade de quem você segue e novidades
- Instalável no celular (PWA)

## Comunidade (fase seguinte ao MVP)

Mini fórum por jogo, "tipo um mini Reddit":

- Cada jogo tem seu fórum (na prática, uma consulta aos posts daquele jogo).
- Qualquer pessoa **lê**, mesmo sem login. Para **publicar** no fórum de um jogo, a
  pessoa precisa ter o jogo na biblioteca como Jogando, Zerado ou Abandonado.
- O mesmo post aparece no fórum do jogo, no perfil e no feed de quem postou e de quem
  a segue (um registro só, consultado em lugares diferentes).
- Tipos de post: resultado de partida (LoL), resultado de gacha, conquista, discussão.
  Depois: guia, pedido de ajuda, curiosidade.
- Conteúdo estruturado por tipo (campos próprios, guardados como JSON validado no código).
  Integrações (Riot, Steam) poderão preencher esses campos automaticamente.
- Compartilhável em redes sociais: página pública do post com imagem de pré-visualização
  gerada pelo Next, link, botão de compartilhar e download da imagem (para o Instagram).
- Depois: comentários em árvore, reações, "resolvido" em pedidos de ajuda, fixar guias.
- Moderação (denunciar, remover, limite contra spam) e termos de uso antes de abrir
  o app ao público.

## Fora do MVP (fases futuras)

- Integrações: Discord, Steam, Riot, Instagram
- Histórico de partidas (LoL, DBD)
- Histórico de gacha
- Upload de imagens pelos usuários (exige armazenamento e moderação)

## Stack

Next.js, React, TypeScript, PostgreSQL, pnpm

## Decisões

- 2026-11-28: Prisma 7 em vez de 8. O 8 ainda estava em release candidate
  e com mudanças entre versões; o 7 é estável e mais documentado.
  Migrar para o 8 depois, quando for estável.
- 2026-11-28: PostgreSQL instalado em cada computador. A estrutura do
  banco é versionada por migrations; os dados não são compartilhados.
- 2026-11-28: GitHub (repositório privado) como remoto para sincronizar
  os dois computadores.
- 2026-12-03: nota de 0 a 10, guardada como inteiro de 0 a 100 em décimos
  (85 = 8,5); horas jogadas guardadas em minutos.
- 2026-12-03: 4 status na biblioteca (Quero jogar, Jogando, Zerado, Abandonado).
- 2026-12-03: seguir é de mão única, sem aprovação (como Instagram e Letterboxd).
- 2026-12-03: progresso, horas por gênero e "Amigos jogando" são **calculados** a partir
  da biblioteca, não guardados em colunas próprias (evita números duplicados).
- 2026-12-03: fórum por jogo, aberto para leitura; publicar exige o jogo na biblioteca
  como Jogando, Zerado ou Abandonado.
