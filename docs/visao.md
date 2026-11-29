# Memory Card: Visão do projeto

## Objetivo

Rede social sobre jogos, feita como projeto pessoal e de treino
nas tecnologias Next.js, React, TypeScript e PostgreSQL.

## Escopo do MVP (primeira versão)

- Criar conta e fazer login
- Buscar jogos e importar de uma API externa (IGDB)
- Biblioteca pessoal: jogando agora, já joguei, quero jogar
- Dar nota aos jogos
- Perfil público com a biblioteca e as notas
- Instalável no celular (PWA)

## Fora do MVP (fases futuras)

- Integrações: Discord, Steam, Riot, Instagram
- Histórico de partidas (LoL, DBD)
- Histórico de gacha
- Cards compartilháveis para redes sociais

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
