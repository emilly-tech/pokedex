# Roteiro da apresentação (uns 3 a 5 minutos)

## 1. Introdução (30s)
- Meu tema foi **Pokémon**, usando a **PokéAPI**.
- Feito com React Native e Expo.

## 2. Tela de listagem (1 min)
- Mostrar os pokémons em 2 colunas, com imagem, número e nome.
- Digitar um nome na barra de **pesquisa** (ex: "pika").
- Clicar em um **tipo** (ex: Fogo) para filtrar. Clicar de novo tira o filtro.
- Pesquisar algo que não existe (ex: "xyz") para mostrar a mensagem de **nenhum resultado**.

## 3. Tela de detalhes (1 min)
- Tocar em um pokémon.
- Mostrar imagem, tipos, altura, peso, habilidades e as barras de status.
- Voltar pela seta do topo (navegação).

## 4. Tratamento de erros (30s)
- Desligar o Wi-Fi e abrir o app (ou puxar de novo) para mostrar a mensagem de **erro** e o botão **Tentar novamente**.
- Mostrar o indicador de **carregamento** ao abrir a lista.

## 5. Código (1 min)
- `src/services/api.js`: onde ficam as requisições `fetch` e o tratamento do JSON.
- `ListaScreen.js`: estados `carregando`, `erro`, `busca` e `tipoSelecionado`.
- `DetalhesScreen.js`: recebe o `id` pela navegação e busca os detalhes.
- `App.js`: configuração da navegação em pilha.

## 6. Encerramento (15s)
- Código no GitHub: https://github.com/emilly-tech/pokedex
