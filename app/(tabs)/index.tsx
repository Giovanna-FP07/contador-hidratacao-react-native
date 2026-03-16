import { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {

  const [copos, setCopos] = useState(0);
  const [mensagem, setMensagem] = useState('');

  useEffect(() => {
    if (copos >= 8) {
      setMensagem('🏆 Meta do dia atingida!');
    } else {
      setMensagem('');
    }
  }, [copos]);

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>💧 Hidratação</Text>

      <Text style={styles.contador}>
        {copos} copos
      </Text>

      <Text style={styles.emoji}>
        {'🥤'.repeat(copos)}
      </Text>

      <Text style={styles.msg}>
        {mensagem}
      </Text>

      <TouchableOpacity
        style={styles.botaoAdicionar}
        onPress={() => setCopos(copos + 1)}
      >
        <Text style={styles.textoBotao}>+ Adicionar copo</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botaoReset}
        onPress={() => setCopos(0)}
      >
        <Text style={styles.textoBotao}>Resetar</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  titulo: {
    fontSize: 30,
    color: '#38bdf8',
    fontWeight: 'bold',
    marginBottom: 20,
  },

  contador: {
    fontSize: 60,
    color: 'white',
    fontWeight: 'bold',
  },

  emoji: {
    fontSize: 28,
    marginVertical: 10,
  },

  msg: {
    fontSize: 18,
    color: '#22c55e',
    marginBottom: 30,
    fontWeight: 'bold',
  },

  botaoAdicionar: {
    backgroundColor: '#3b82f6',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    width: 200,
    alignItems: 'center',
  },

  botaoReset: {
    backgroundColor: '#ef4444',
    padding: 15,
    borderRadius: 10,
    width: 200,
    alignItems: 'center',
  },

  textoBotao: {
    color: 'white',
    fontWeight: 'bold',
  }

});