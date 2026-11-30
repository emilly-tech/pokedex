// Funções que fazem as requisições na PokéAPI
const BASE_URL = 'https://pokeapi.co/api/v2';

// só vou usar os 1025 primeiros (os outros são formas alternativas)
const TOTAL_POKEMONS = 1025;

// Monta a URL da imagem usando o id do pokémon
function urlImagem(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

// Pega o id que fica no final da url (ex: .../pokemon/25/)
function pegarId(url) {
  const partes = url.split('/');
  return Number(partes[partes.length - 2]);
}

// Transforma o item que vem da API no formato que o app usa
function formatarItem(nome, url) {
  const id = pegarId(url);
  return { id, nome, imagem: urlImagem(id) };
}

// Lista com todos os pokémons
export async function buscarPokemons() {
  const resposta = await fetch(`${BASE_URL}/pokemon?limit=${TOTAL_POKEMONS}`);
  if (!resposta.ok) {
    throw new Error('Não foi possível carregar os pokémons.');
  }
  const dados = await resposta.json();
  return dados.results.map((item) => formatarItem(item.name, item.url));
}

// Lista só os pokémons de um tipo
export async function buscarPokemonsPorTipo(tipo) {
  const resposta = await fetch(`${BASE_URL}/type/${tipo}`);
  if (!resposta.ok) {
    throw new Error('Não foi possível carregar esse tipo.');
  }
  const dados = await resposta.json();
  return dados.pokemon
    .map((item) => formatarItem(item.pokemon.name, item.pokemon.url))
    .filter((p) => p.id <= TOTAL_POKEMONS)
    .sort((a, b) => a.id - b.id);
}

// Detalhes de um pokémon
export async function buscarDetalhes(id) {
  const resposta = await fetch(`${BASE_URL}/pokemon/${id}`);
  if (!resposta.ok) {
    throw new Error('Não foi possível carregar os detalhes.');
  }
  const dados = await resposta.json();
  return {
    id: dados.id,
    nome: dados.name,
    imagem: urlImagem(dados.id),
    altura: dados.height / 10, // vem em decímetros, converto pra metros
    peso: dados.weight / 10, // vem em hectogramas, converto pra kg
    tipos: dados.types.map((t) => t.type.name),
    habilidades: dados.abilities.map((a) => a.ability.name),
    status: dados.stats.map((s) => ({
      nome: s.stat.name,
      valor: s.base_stat,
    })),
  };
}
