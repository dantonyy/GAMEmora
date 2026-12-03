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

- **Início:** destaque "Em alta" (feito, com dados reais do IGDB). Faltam: Continuar jogando,
  Novos jogos, Suas horas e Amigos jogando (coluna de amigos à direita no desktop).
- **Jogos:** catálogo com busca e filtros por gênero (a desenhar na direção D).
- **Perfil:** a redesenhar na direção D (vitrine de 4 favoritos, abas Jogando, Jogados,
  Quero jogar e Atividade).
- **Página do jogo, Biblioteca, Conexões:** ainda a desenhar.
- **Configurações, Entrar, Criar conta:** funcionam, com o visual novo só nas cores e fontes.

## Temas futuros

O visual é feito de variáveis (cores, raio dos cantos, espessura do pixel, fonte dos
títulos). Um tema novo é um conjunto de valores para essas variáveis (atributo
`data-tema` no `<html>`, ao lado do `data-theme` claro/escuro). Ver `convencoes.md`.

## A decidir

- Escala de nota: estrelas 1-5, 0-10 ou 0-100 (hoje o destaque mostra a nota do IGDB, 0-100).
- Status da biblioteca (sugestão: Quero jogar, Jogando, Zerado, Abandonado).
- URL do perfil: `/u/danto`.
- App social (feed e amigos) ou diário pessoal.

## Decidido

- Login do MVP: e-mail e senha, nome de usuário e Discord (Google e X depois).
- Preferências de idioma e tema acompanham a conta (salvas no banco).
