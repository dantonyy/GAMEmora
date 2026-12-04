# Design do Memory Card

Protótipos: https://claude.ai/artifact/PsJKNWpeGBsRjLGh5rZLVe (as telas da direção D
ficam no fim do canvas).

## Decisões

- Direção visual: **D (clara, social e com pixel art como acento)**, com modo claro e escuro.
  A direção A (escura e vibrante) foi substituída.
- Referências: menu com o item ativo "saltando" da barra (Pinterest) e painel de jogos com
  barra lateral, destaque grande, lista de amigos e estatísticas (Pinterest).
- Pixel art é **acento**, não o estilo todo: ícones, avatares, selos de nota, barras de
  progresso, bordas de caixas pequenas e títulos. O resto é arredondado e limpo.
- Fontes: **Jersey 10** (títulos, pixel) e **Inter** (texto). A Pixelify Sans foi testada e
  descartada porque "f" e "i" ficavam confusos.
- Celular primeiro (PWA), com layout próprio para telas largas (`md:`).
- Em telas muito largas o conteúdo fica centralizado, com no máximo 1400 px.
- Só cores do tema nos componentes (`bg-cartao`, `text-texto-suave`, `bg-primaria`...), nada
  de cor fixa, para acompanhar tema claro/escuro e temas futuros.

## Paleta (tema padrão)

| Token                  | Claro     | Escuro    |
| ---------------------- | --------- | --------- |
| fundo                  | `#F2EEFF` | `#110F29` |
| cartão                 | `#FFFFFF` | `#1D1A44` |
| texto                  | `#1B1740` | `#F2EFFF` |
| texto suave            | `#6B6892` | `#A9A5D2` |
| primária               | `#5B3DF5` | `#8466FF` |
| destaque (rosa)        | `#FF5C8A` | `#FF6F9B` |
| amarelo (selo de nota) | `#FFD84D` | `#FFD84D` |
| borda pixel            | `#1B1740` | `#CFC6FF` |

Os valores reais ficam em `src/app/globals.css` (variáveis CSS). Este quadro é só referência.

## Navegação e topo

- **Menu:** barra flutuante com o item ativo num círculo que sai da barra, com um entalhe.
  Celular: embaixo. Desktop: vertical, à esquerda, com o logo pixel no topo.
  O centro do círculo fica um pouco para dentro da barra e o entalhe é maior que o círculo,
  para sobrar espaço até o conteúdo. As medidas são as variáveis `--recuo` e
  `--raio-entalhe` em `BarraNavegacao.css`.
  - Itens: Início, Jogos, Biblioteca, Perfil.
  - **O menu lembra de onde você veio:** na página de um jogo ele marca a seção de onde a
    pessoa chegou (Início, Jogos, Biblioteca ou Perfil), guardada no `sessionStorage` da aba.
    Aba nova, sem histórico, marca Jogos.
  - Ideia futura: uma variante com o item ativo num quadrado pixel (como opção de tema).
- **Topo:** saudação ("Bom dia, Nome"), **busca global**, sino e avatar (menu do usuário:
  Meu perfil, Configurações, Conexões, Sair). No celular, o logo e os controles ficam numa
  linha, e a saudação e a busca vêm abaixo. Idioma e tema ficam em Configurações > Aparência.
- **Busca global:** resultados aparecem enquanto a pessoa digita (a partir de 2 letras, com
  espera de 250 ms). Dois grupos: **Jogos** (os 6 mais populares que combinam, com capa e
  ano) e **Páginas e configurações** (Início, Jogos, Biblioteca, Configurações, Tema e
  idioma, Conexões; ignora acentos e entende palavras-chave como "steam" e "tema").
  Teclado: setas escolhem, Enter abre (sem item escolhido, vai para `/jogos?q=...`), Esc
  fecha. Perfil, pessoas e discussões entram quando existirem.
- **Avatar:** quadrado com borda pixel; foto do Discord quando existir, senão a inicial.

## Páginas

- **Início**, no desktop em duas colunas (no celular tudo empilha):
  - Coluna da esquerda: destaque "Em alta" (feito, dados reais do IGDB; **vai virar um
    carrossel de banners**, ver `pendencias.md`); **faixa de posts de quem você segue**
    (em destaque, logo abaixo do destaque, no formato da faixa de "Novos jogos"); Novos
    jogos (feito: os 20 lançamentos mais recentes, do mais novo para o mais antigo, com a
    data de lançamento no cartão, numa fileira que rola para o lado).
  - Coluna da direita: Continuar jogando, Suas horas e **Atividade de amigos** (feito).
  - A faixa de posts nunca fica vazia: quem ainda não segue ninguém vê os posts em alta da
    comunidade e um convite para seguir pessoas.
  - Continuar jogando, Suas horas e Atividade de amigos leem do banco (sem dados de
    exemplo), com estado vazio quando não há nada. "Continuar jogando" mostra só os jogos
    com status Jogando (os importados da Steam entram como Na estante, de propósito).
  - **Atividade de amigos:** lista vertical, da mais nova para a mais velha, com avatar,
    frase ("Marina zerou God of War"), tempo relativo e o selo da nota nas avaliações. Lê o
    histórico (`Activity`) de quem a pessoa segue, só o que for público.
  - **Suas horas:** soma só os jogos que têm horas e avisa quantos jogos estão sem (horas
    são opcionais). Números estimados aparecem com "~".
- **Jogos** (`/jogos`, feito): catálogo com grade de capas (24 por página, com paginação),
  só jogos com capa. Tudo fica na URL (link compartilhável, botão voltar funciona):
  - **Busca** pelo nome (`?q=`), mantendo ordem e filtros ao buscar.
  - **Ordenação** (`?ordem=`): Mais populares (padrão, por número de avaliações), Melhor
    nota, Lançamentos recentes, Mais antigos, A–Z e Z–A. Em "Melhor nota" só entram jogos
    com 10 avaliações ou mais, e a tela avisa; "Lançamentos recentes" ignora datas futuras.
  - **Filtros** (um valor por vez, combináveis; valor inválido na URL é ignorado):
    - Gênero (`?genero=`): 23 gêneros do IGDB, com nomes traduzidos, em ordem alfabética.
    - Plataforma (`?plataforma=`): 38 plataformas principais (das 168 do banco), em grupos
      (PC e web, PlayStation, Xbox, Nintendo, Celular, Sega, Realidade virtual, Retrô).
    - Ano (`?ano=`): por década (Anos 2020 a 1980) ou por ano (do atual até 1980).
    - Nota mínima (`?nota=`): 90, 80, 70 ou 60 ou mais (exige 10 avaliações).
    - Duração (`?duracao=`): Curto (até 5 h), Médio (5 a 20 h) ou Longo (mais de 20 h),
      pelo tempo "normal" para zerar do IGDB; só aparecem jogos com esse dado.
  - Trocar um filtro, a busca ou a ordem volta para a página 1.
- **Página do jogo** (feito): dados do IGDB e o cartão **"Na sua biblioteca"**:
  - **Status** em 6 botões (ver "Status da biblioteca" abaixo).
  - **Nota em estrelas**, de 0,5 a 5, com meias estrelas (cada metade da estrela é um
    clique; clicar na nota atual limpa). Só aparece depois que o jogo tem um status.
  - **Horas jogadas**: campo (aceita `12,5` ou `12.5`), caixa "É uma estimativa" e botão
    Salvar. Quando o valor veio da Steam aparece "Importado da Steam"; ao editar, passa a
    ser manual.
  - Quem não está logado vê um convite para entrar.
  - O fórum do jogo entra na fase da comunidade.
- **Biblioteca** (`/biblioteca`, feito): filtros por status com a contagem de cada um (só os
  que têm jogos) e um ponto colorido; 7 ordenações (horas, A–Z, Z–A, mudou de status
  recentemente, lançamento, nota geral; padrão: mais horas primeiro); grade de capas. Cada
  cartão mostra o **selo de status colorido, clicável** (toque abre a lista de status do
  navegador e muda na hora), as horas e a **sua nota** (`★ 4,5`). Estado vazio com atalho
  para a página de Conexões. Hoje não tem paginação (renderiza tudo).
- **Conexões** (`/conexoes`, feito): separa os três tipos de ligação.
  - Identidade e dados: **Steam** (vincular, trocar conta, ver perfil, **importar a
    biblioteca**, desvincular) e **Discord** (vincular e desvincular; não deixa desvincular
    a única forma de entrar na conta).
  - Destinos de compartilhamento (Instagram etc.): não precisam de conexão (ver Decidido).
- **Perfil:** **híbrido**, vitrine visual em cima (3 a 5 jogos favoritos, o "jogo que
  representa você", gêneros e plataformas) e estatísticas embaixo. Abas Jogando, Jogados,
  Quero jogar, Pausados e Atividade. A redesenhar na direção D; `/perfil` ainda dá 404.
- **Configurações, Entrar, Criar conta:** funcionam, com o visual novo só nas cores e fontes.

## Status da biblioteca (selos)

Cada status tem a sua cara, só com cores do tema:

| Status      | Selo                                      |
| ----------- | ----------------------------------------- |
| Jogando     | menta, com anel branco (o mais chamativo) |
| Pausado     | amarelo                                   |
| Quero jogar | primária                                  |
| Zerado      | cartão                                    |
| Abandonado  | destaque (rosa)                           |
| Na estante  | cartão 2, texto suave (o mais discreto)   |

## Temas futuros

O visual é feito de variáveis (cores, raio dos cantos, espessura do pixel, fonte dos
títulos). Um tema novo é um conjunto de valores para essas variáveis (atributo
`data-tema` no `<html>`, ao lado do `data-theme` claro/escuro). Ver `convencoes.md`.

## A decidir

- URL do perfil: `/u/danto`.
- Quem aparece no fórum de um jogo sem login (leitura aberta, mas e o perfil dos autores?).
- O feed do Início também deve incluir posts dos jogos da biblioteca da pessoa, além dos
  de quem ela segue?
- Privacidade da atividade e do perfil: cada pessoa poder esconder tudo ou só certos tipos
  (hoje todo evento nasce público, o campo `isPublic` já existe).
- Mudar a nota várias vezes seguidas gera vários eventos de atividade ou um só?

## Decidido

- Login do MVP: e-mail e senha, nome de usuário e Discord (Google e X depois; Google só como
  opção de entrada).
- Preferências de idioma e tema acompanham a conta (salvas no banco).
- O app é social (seguir, feed, comunidade por jogo), não um diário pessoal. Equilibrado,
  com a identidade (perfil e histórico) no centro.
- **Nota em estrelas, de 0,5 a 5, com meias estrelas** (decidido em 2026-12-04, no lugar de
  "0 a 10"). No banco continua o campo `rating` de 0 a 100: cada estrela vale 20 e cada meia
  estrela, 10.
- **Status da biblioteca (6):** Quero jogar, Jogando, Pausado, Zerado, Abandonado e
  **Na estante** (tem o jogo, ainda sem classificação; é o padrão de tudo o que vem da
  importação da Steam). "Rejogando" é a contagem de vezes que zerou (e novas datas), não um
  status.
- Horas jogadas são opcionais, com origem (manual, Steam) e marca de estimativa. A
  importação da Steam nunca sobrescreve horas digitadas à mão.
- Seguir é de mão única, sem aprovação.
- Fórum por jogo, "meio a meio": leitura aberta; Ajuda e dúvidas aberta a qualquer pessoa
  logada; as outras categorias exigem o jogo na biblioteca. Selo para quem tem o jogo.
- Feed do Início: faixa de posts de quem a pessoa segue, em destaque.
- Atividade de amigos mostra qualquer atividade pública (adicionou jogo, mudou status,
  avaliou, seguiu alguém; depois, posts). É um histórico de eventos (tabela `Activity`),
  separado do estado atual da biblioteca (`LibraryEntry`). **Importações não geram
  atividade** (um import traria centenas de eventos de uma vez).
- O banner "Em alta" deixa de ser um jogo só: vira um carrossel com vários banners.
- **Biblioteca e Jogos são páginas separadas** (não abas da mesma página). O menu lembra de
  onde a pessoa veio ao abrir um jogo.
- **Instagram não precisa de conexão para compartilhar** (gera a imagem e usa o
  compartilhar do celular ou o download). O "@instagram" do perfil é só um link, sem
  verificação. Battle.net e Riot ficam para depois, como conexões de nicho.
- "Entrar com a Steam" fica para depois, e só para contas já vinculadas.
