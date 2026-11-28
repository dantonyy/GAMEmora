// Tipos de entrada do IGDB que consideramos "jogos de verdade":
// 0 principal, 4 expansão independente, 8 remake, 9 remaster, 10 jogo expandido
export const TIPOS_DE_JOGO = [0, 4, 8, 9, 10];

// Corte de relevância da importação completa:
// só jogos com pelo menos esta quantidade de avaliações.
// Os demais entram sob demanda, quando alguém buscar por eles.
export const MIN_AVALIACOES = 1;

export const FILTRO_RELEVANTES = `game_type = (${TIPOS_DE_JOGO.join(", ")}) & total_rating_count >= ${MIN_AVALIACOES}`;
