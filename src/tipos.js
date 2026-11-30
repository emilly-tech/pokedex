// Lista de tipos de pokémon (nome na API, nome em português e cor)
export const TIPOS = [
  { api: 'normal', nome: 'Normal', cor: '#A8A878' },
  { api: 'fire', nome: 'Fogo', cor: '#F08030' },
  { api: 'water', nome: 'Água', cor: '#6890F0' },
  { api: 'grass', nome: 'Planta', cor: '#78C850' },
  { api: 'electric', nome: 'Elétrico', cor: '#F8D030' },
  { api: 'ice', nome: 'Gelo', cor: '#98D8D8' },
  { api: 'fighting', nome: 'Lutador', cor: '#C03028' },
  { api: 'poison', nome: 'Veneno', cor: '#A040A0' },
  { api: 'ground', nome: 'Terra', cor: '#E0C068' },
  { api: 'flying', nome: 'Voador', cor: '#A890F0' },
  { api: 'psychic', nome: 'Psíquico', cor: '#F85888' },
  { api: 'bug', nome: 'Inseto', cor: '#A8B820' },
  { api: 'rock', nome: 'Pedra', cor: '#B8A038' },
  { api: 'ghost', nome: 'Fantasma', cor: '#705898' },
  { api: 'dragon', nome: 'Dragão', cor: '#7038F8' },
  { api: 'dark', nome: 'Sombrio', cor: '#705848' },
  { api: 'steel', nome: 'Aço', cor: '#B8B8D0' },
  { api: 'fairy', nome: 'Fada', cor: '#EE99AC' },
];

// Procura o tipo pelo nome que vem da API
export function acharTipo(nomeApi) {
  return TIPOS.find((t) => t.api === nomeApi);
}
