# Pokédex

Trabalho prático da disciplina de **Dispositivos Móveis**.
Aplicativo feito com **React Native + Expo** que consome a **PokéAPI**.

## Tema e API

- **Tema:** Pokémon
- **API:** [PokéAPI](https://pokeapi.co/), pública e sem necessidade de chave

Endpoints usados:

| Endpoint | Para que serve |
|---|---|
| `GET /pokemon?limit=1025` | listar todos os pokémons |
| `GET /type/{tipo}` | listar os pokémons de um tipo |
| `GET /pokemon/{id}` | detalhes de um pokémon |

As imagens vêm do repositório de sprites da própria PokéAPI (artwork oficial).

## Funcionalidades

- Tela de **listagem** em 2 colunas, com imagem, número e nome
- Tela de **detalhes** com imagem, tipos, altura, peso, habilidades e status base (com barras)
- **Pesquisa** por nome
- **Filtro por tipo** (Fogo, Água, Planta etc.), clicando de novo no tipo o filtro é removido
- Indicador de **carregamento**
- Mensagem de **nenhum resultado** quando a pesquisa não encontra nada
- Mensagem de **erro de comunicação** com botão "Tentar novamente"
- **Navegação** entre as telas com React Navigation (stack)

## Como o app funciona

1. A `ListaScreen` chama `buscarPokemons()` (ou `buscarPokemonsPorTipo()` quando há um tipo selecionado).
2. A resposta JSON é transformada em objetos com `id`, `nome` e `imagem`.
3. A pesquisa filtra essa lista no próprio aplicativo, já que a PokéAPI não tem busca por nome parcial.
4. Ao tocar em um card, o app navega para `DetalhesScreen` passando o `id`, que chama `buscarDetalhes(id)`.

## Estrutura do código

```
App.js                          navegação entre as telas
src/services/api.js             requisições na PokéAPI
src/tipos.js                    tipos de pokémon, nomes em português e cores
src/screens/ListaScreen.js      listagem, pesquisa e filtro
src/screens/DetalhesScreen.js   detalhes do pokémon
```

## Como rodar

Precisa do [Node.js](https://nodejs.org/) instalado.

```
git clone https://github.com/emilly-tech/pokedex
cd pokedex
npm install
npx expo start
```

Depois é só ler o QR Code com o app **Expo Go** no celular (celular e computador na mesma rede Wi-Fi).
Também dá para apertar `a` para abrir no emulador Android ou `w` para abrir no navegador.

## Tecnologias

- React Native
- Expo
- React Navigation
- PokéAPI
