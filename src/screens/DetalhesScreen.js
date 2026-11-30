import { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { buscarDetalhes } from '../services/api';
import { acharTipo } from '../tipos';

// nomes dos status em português
const NOMES_STATUS = {
  hp: 'HP',
  attack: 'Ataque',
  defense: 'Defesa',
  'special-attack': 'Atq. Esp.',
  'special-defense': 'Def. Esp.',
  speed: 'Velocidade',
};

export default function DetalhesScreen({ route }) {
  const { id } = route.params;

  const [pokemon, setPokemon] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    carregar();
  }, []);

  async function carregar() {
    setCarregando(true);
    setErro('');
    try {
      const dados = await buscarDetalhes(id);
      setPokemon(dados);
    } catch (e) {
      setErro('Erro de comunicação. Verifique sua internet e tente de novo.');
    } finally {
      setCarregando(false);
    }
  }

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#D32F2F" />
        <Text style={styles.aviso}>Carregando detalhes...</Text>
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
    <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
      <Image source={{ uri: pokemon.imagem }} style={styles.imagem} />
      <Text style={styles.numero}>#{String(pokemon.id).padStart(3, '0')}</Text>
      <Text style={styles.nome}>{pokemon.nome}</Text>

      <View style={styles.linha}>
        {pokemon.tipos.map((t) => {
          const tipo = acharTipo(t);
          return (
            <View
              key={t}
              style={[styles.tipo, { backgroundColor: tipo ? tipo.cor : '#999' }]}
            >
              <Text style={styles.textoTipo}>{tipo ? tipo.nome : t}</Text>
            </View>
          );
        })}
      </View>

      <View style={styles.caixa}>
        <Text style={styles.titulo}>Informações</Text>
        <Text style={styles.info}>Altura: {pokemon.altura} m</Text>
        <Text style={styles.info}>Peso: {pokemon.peso} kg</Text>
        <Text style={styles.info}>
          Habilidades: {pokemon.habilidades.join(', ')}
        </Text>
      </View>

      <View style={styles.caixa}>
        <Text style={styles.titulo}>Status base</Text>
        {pokemon.status.map((s) => (
          <View key={s.nome} style={styles.linhaStatus}>
            <Text style={styles.nomeStatus}>{NOMES_STATUS[s.nome] || s.nome}</Text>
            <Text style={styles.valorStatus}>{s.valor}</Text>
            <View style={styles.barraFundo}>
              {/* 255 é o maior valor possível de status base */}
              <View
                style={[
                  styles.barra,
                  { width: `${Math.min((s.valor / 255) * 100, 100)}%` },
                ]}
              />
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  conteudo: { alignItems: 'center', padding: 16 },
  imagem: { width: 220, height: 220 },
  numero: { color: '#888', fontSize: 16 },
  nome: { fontSize: 28, fontWeight: 'bold', textTransform: 'capitalize', marginBottom: 8 },
  linha: { flexDirection: 'row', marginBottom: 16 },
  tipo: { paddingHorizontal: 16, paddingVertical: 6, borderRadius: 16, marginHorizontal: 4 },
  textoTipo: { color: '#fff', fontWeight: 'bold' },
  caixa: {
    backgroundColor: '#fff',
    width: '100%',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  titulo: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  info: { fontSize: 16, marginBottom: 4, textTransform: 'capitalize' },
  linhaStatus: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  nomeStatus: { width: 90, fontSize: 14 },
  valorStatus: { width: 36, fontWeight: 'bold' },
  barraFundo: { flex: 1, height: 10, backgroundColor: '#E0E0E0', borderRadius: 5 },
  barra: { height: 10, backgroundColor: '#D32F2F', borderRadius: 5 },
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  aviso: { textAlign: 'center', marginTop: 20, color: '#666', fontSize: 16 },
  erro: { textAlign: 'center', color: '#B71C1C', fontSize: 16, marginBottom: 16 },
  botao: { backgroundColor: '#D32F2F', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 8 },
  textoBotao: { color: '#fff', fontWeight: 'bold' },
});
