import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { buscarPokemons, buscarPokemonsPorTipo } from '../services/api';
import { TIPOS } from '../tipos';

export default function ListaScreen({ navigation }) {
  const [pokemons, setPokemons] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [busca, setBusca] = useState('');
  const [tipoSelecionado, setTipoSelecionado] = useState(null);

  // carrega a lista sempre que o tipo muda
  useEffect(() => {
    carregar();
  }, [tipoSelecionado]);

  async function carregar() {
    setCarregando(true);
    setErro('');
    try {
      let lista;
      if (tipoSelecionado) {
        lista = await buscarPokemonsPorTipo(tipoSelecionado);
      } else {
        lista = await buscarPokemons();
      }
      setPokemons(lista);
    } catch (e) {
      setErro('Erro de comunicação. Verifique sua internet e tente de novo.');
    } finally {
      setCarregando(false);
    }
  }

  // filtra pelo que foi digitado na pesquisa
  const listaFiltrada = pokemons.filter((p) =>
    p.nome.toLowerCase().includes(busca.trim().toLowerCase())
  );

  function escolherTipo(tipo) {
    // se clicar no mesmo tipo de novo, tira o filtro
    if (tipo === tipoSelecionado) {
      setTipoSelecionado(null);
    } else {
      setTipoSelecionado(tipo);
    }
  }

  function renderItem({ item }) {
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('Detalhes', { id: item.id, nome: item.nome })}
      >
        <Image source={{ uri: item.imagem }} style={styles.imagem} />
        <Text style={styles.numero}>#{String(item.id).padStart(3, '0')}</Text>
        <Text style={styles.nome}>{item.nome}</Text>
      </TouchableOpacity>
    );
  }

  function renderConteudo() {
    if (carregando) {
      return (
        <View style={styles.centro}>
          <ActivityIndicator size="large" color="#D32F2F" />
          <Text style={styles.aviso}>Carregando pokémons...</Text>
        </View>
      );
    }

    if (erro) {
      return (
        <View style={styles.centro}>
          <Text style={styles.erro}>{erro}</Text>
          <TouchableOpacity style={styles.botao} onPress={carregar}>
            <Text style={styles.textoBotao}>Tentar novamente</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <FlatList
        data={listaFiltrada}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        numColumns={2}
        initialNumToRender={10}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          <Text style={styles.aviso}>Nenhum pokémon encontrado.</Text>
        }
      />
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.busca}
        placeholder="Pesquisar pokémon..."
        value={busca}
        onChangeText={setBusca}
        autoCapitalize="none"
      />

      <View style={styles.filtros}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {TIPOS.map((tipo) => (
            <TouchableOpacity
              key={tipo.api}
              style={[
                styles.chip,
                { backgroundColor: tipo.cor },
                tipoSelecionado === tipo.api && styles.chipAtivo,
              ]}
              onPress={() => escolherTipo(tipo.api)}
            >
              <Text style={styles.textoChip}>{tipo.nome}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {renderConteudo()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  busca: {
    backgroundColor: '#fff',
    margin: 12,
    marginBottom: 8,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 16,
  },
  filtros: { height: 48, paddingLeft: 12 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    height: 36,
    opacity: 0.6,
  },
  chipAtivo: { opacity: 1, borderWidth: 2, borderColor: '#333' },
  textoChip: { color: '#fff', fontWeight: 'bold' },
  lista: { padding: 8 },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 6,
    padding: 10,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
  },
  imagem: { width: 110, height: 110 },
  numero: { color: '#888', fontSize: 12, marginTop: 4 },
  nome: { fontSize: 16, fontWeight: 'bold', textTransform: 'capitalize' },
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  aviso: { textAlign: 'center', marginTop: 20, color: '#666', fontSize: 16 },
  erro: { textAlign: 'center', color: '#B71C1C', fontSize: 16, marginBottom: 16 },
  botao: { backgroundColor: '#D32F2F', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 8 },
  textoBotao: { color: '#fff', fontWeight: 'bold' },
});
