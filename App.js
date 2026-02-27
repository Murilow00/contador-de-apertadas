import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function App() {
  const [contador, setContador] = useState(0);

  const incrementar = () => {
    setContador(contador + 1);
  };

  const decrementar = () => {
    setContador(contador - 1);
  };

  const reiniciar = () => {
    setContador(0)
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Contador de apertadas </Text>

      <Text style={styles.numero}>{contador}</Text>

      <View style={styles.linhaDeBotoes}>
        <TouchableOpacity style={styles.botaoMenos} onPress={decrementar}>
          <Text style={styles.textoBotao}>-</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoMais} onPress={incrementar}>
          <Text style={styles.textoBotao}>+</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.reiniciar} onPress={reiniciar}>
          <Text style={styles.textoBotao}>±</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white'
  },
  titulo: {
    fontSize: 24,
    marginBottom: 20,
  },
  numero: {
    fontSize: 48,
    marginBottom: 20,
  },
  linhaDeBotoes: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  botaoMais: {
    backgroundColor: 'purple',
    padding: 15,
    margin: 10,
    borderRadius: 8,
  },
  botaoMenos: {
    backgroundColor: 'orange',
    padding: 15,
    margin: 10,
    borderRadius: 8,
  },
  textoBotao: {
    color: 'white',
    fontSize: 20,
  },
  reiniciar: {
    backgroundColor: 'blue',
    borderRadius: 90,
    justifyContent: 'center',
    alignItems: 'center',
    width: 60,
    height: 60
  }

});