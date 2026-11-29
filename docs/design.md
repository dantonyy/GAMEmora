# Design do Memory Card

Protótipos: https://claude.ai/artifact/PsJKNWpeGBsRjLGh5rZLVe

## Decisões

- Direção visual: **A (escuro e vibrante)**.
  - Fundo quase preto (`#0B0B14`), cartões `#171726`, brilhos violeta (`#8B5CF6`) e ciano (`#22D3EE`).
  - Notas em verde-água (`#5EEAD4`).
  - Fontes: Space Grotesk (títulos) e Inter (texto).
- Celular primeiro (PWA). Navegação: barra inferior em pílula flutuante (Início, Jogos, Biblioteca, Perfil).
- Desktop: barra lateral arredondada e flutuante, busca no topo.
- Botão de usuário no cabeçalho vira menu (Meu perfil, Configurações, Conexões, Sair).

## Páginas

- **Início:** Continuar jogando, Amigos jogando, Em alta no Memory Card.
- **Jogos:** catálogo com busca e filtros por gênero.
- **Perfil:** a redesenhar (vitrine de 4 favoritos, abas Jogando/Jogados/Quero jogar/Atividade).
- **Página do jogo, Biblioteca, Configurações:** ainda a desenhar.

## A decidir

- Escala de nota: estrelas 1-5, 0-10 ou 0-100.
- Status da biblioteca (sugestão: Quero jogar, Jogando, Zerado, Abandonado).
- Login do MVP: só Discord ou também e-mail e senha.
- URL do perfil: `/u/danto`.
- App social (feed e amigos) ou diário pessoal.
