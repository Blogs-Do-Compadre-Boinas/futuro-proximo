export interface FaixaMusica {
  titulo: string;
  artista?: string;
  src: string;
}

// Playlist comum aos 6 blogs. Os ficheiros estao em public/audio/faixas/.
// Mostra-se apenas o nome da faixa (sem artista).
export const faixas: FaixaMusica[] = [
  { titulo: 'Bens e Riqueza na Minha Casa', src: '/audio/faixas/01-bens-e-riqueza-na-minha-casa.mp3' },
  { titulo: 'Casinha Portuguesa', src: '/audio/faixas/02-casinha-portuguesa.mp3' },
  { titulo: 'Entre o Eco e o Ego', src: '/audio/faixas/03-entre-o-eco-e-o-ego.mp3' },
  { titulo: 'Eu Sou', src: '/audio/faixas/04-eu-sou.mp3' },
  { titulo: 'Eu Sou (Versão 2)', src: '/audio/faixas/05-eu-sou-versao-2.mp3' },
  { titulo: 'Somos Criação e Criador', src: '/audio/faixas/06-somos-criacao-e-criador.mp3' },
];
