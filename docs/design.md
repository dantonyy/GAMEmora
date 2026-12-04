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
  - Ideia futura: uma variante com o item ativo num quadrado pixel (como opção de tema).
- **Topo:** saudação ("Bom dia, Nome"), busca em pílula, seletor de idioma, botão de tema
  (sol/lua), sino e avatar (menu do usuário). No celular, o logo e os controles ficam numa
  linha, e a saudação e a busca vêm abaixo.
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
    exemplo), com estado vazio quando não há nada.
  - **Atividade de amigos:** lista vertical, da mais nova para a mais velha, com avatar,
    frase ("Marina zerou God of War"), tempo relativo e o selo da nota nas avaliações. Lê o
    histórico (`Activity`) de quem a pessoa segue, só o que for público.
  - **Suas horas:** soma só os jogos que têm horas e avisa quantos jogos estão sem (horas
    são opcionais). Números estimados aparecem com "~".
- **Jogos:** catálogo com busca e filtros por gênero (a desenhar na direção D).
- **Página do jogo:** dados do IGDB, "Adicionar à biblioteca" (status, nota, horas com
  origem e estimativa) e o fórum do jogo (fase da comunidade). A desenhar.
- **Perfil:** **híbrido**, vitrine visual em cima (3 a 5 jogos favoritos, o "jogo que
  representa você", gêneros e plataformas) e estatísticas embaixo. Abas Jogando, Jogados,
  Quero jogar, Pausados e Atividade. A redesenhar na direção D.
- **Biblioteca, Conexões:** ainda a desenhar. Conexões separa três tipos: identidade
  (links), dados (importação, como a Steam) e destinos de compartilhamento.
- **Configurações, Entrar, Criar conta:** funcionam, com o visual novo só nas cores e fontes.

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

## Decidido

- Login do MVP: e-mail e senha, nome de usuário e Discord (Google e X depois).
- Preferências de idioma e tema acompanham a conta (salvas no banco).
- O app é social (seguir, feed, comunidade por jogo), não um diário pessoal. Equilibrado,
  com a identidade (perfil e histórico) no centro.
- Nota de 0 a 10, com meio ponto.
- Status da biblioteca: Quero jogar, Jogando, Pausado, Zerado, Abandonado. "Rejogando" é a
  contagem de vezes que zerou (e novas datas), não um status.
- Horas jogadas são opcionais, com origem (manual, Steam) e marca de estimativa.
- Seguir é de mão única, sem aprovação.
- Fórum por jogo, "meio a meio": leitura aberta; Ajuda e dúvidas aberta a qualquer pessoa
  logada; as outras categorias exigem o jogo na biblioteca. Selo para quem tem o jogo.
- Feed do Início: faixa de posts de quem a pessoa segue, em destaque.
- Atividade de amigos mostra qualquer atividade pública (adicionou jogo, mudou status,
  avaliou, seguiu alguém; depois, posts). É um histórico de eventos (tabela `Activity`),
  separado do estado atual da biblioteca (`LibraryEntry`).
- O banner "Em alta" deixa de ser um jogo só: vira um carrossel com vários banners.
