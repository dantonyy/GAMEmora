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
- **Topo:** saudação ("Bom dia, Nome"), busca em pílula, seletor de idioma, botão de tema
  (sol/lua), sino e avatar (menu do usuário). No celular, o logo e os controles ficam numa
  linha, e a saudação e a busca vêm abaixo.
- **Avatar:** quadrado com borda pixel; foto do Discord quando existir, senão a inicial.

## Páginas

- **Início**, de cima para baixo: destaque "Em alta" (feito, dados reais do IGDB); **faixa
  de posts de quem você segue** (em destaque, logo abaixo do "Em alta", no formato da faixa
  de "Novos jogos"); Novos jogos (feito); à direita no desktop, Continuar jogando e Suas
  horas; embaixo, Amigos jogando.
  - A faixa de posts nunca fica vazia: quem ainda não segue ninguém vê os posts em alta da
    comunidade e um convite para seguir pessoas.
  - Continuar jogando, Suas horas e Amigos jogando leem da biblioteca e dos seguidores
    (sem dados de exemplo), com estado vazio quando não há nada.
- **Jogos:** catálogo com busca e filtros por gênero (a desenhar na direção D).
- **Página do jogo:** dados do IGDB, "Adicionar à biblioteca" (status, nota, horas) e o
  fórum do jogo (fase da comunidade). A desenhar.
- **Perfil:** a redesenhar na direção D (vitrine de 4 favoritos, abas Jogando, Jogados,
  Quero jogar e Atividade).
- **Biblioteca, Conexões:** ainda a desenhar.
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

## Decidido

- Login do MVP: e-mail e senha, nome de usuário e Discord (Google e X depois).
- Preferências de idioma e tema acompanham a conta (salvas no banco).
- O app é social (seguir, feed, comunidade por jogo), não um diário pessoal.
- Nota de 0 a 10, com meio ponto.
- Status da biblioteca: Quero jogar, Jogando, Zerado, Abandonado.
- Seguir é de mão única, sem aprovação.
- Fórum por jogo: leitura aberta; publicar exige o jogo na biblioteca como Jogando, Zerado
  ou Abandonado.
- Feed do Início: faixa de posts de quem a pessoa segue, em destaque.
