import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={estilos.container}>
      <View style={estilos.box}>
        <Text style={estilos.texto}>Coisa Escrita ner</Text>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#9bc7b1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  texto: {
    color: '#0400fa',
    fontSize: '40px',
    fontWeight: 'bold',
  },
  box: {
    padding: '10px',
    borderRadius: '10px',
    shadowColor: '#0400fa',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  }
});
