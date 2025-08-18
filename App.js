import { StyleSheet, View } from 'react-native';
import Header from './src/components/Header';
import Footer from './src/components/Footer';
import Box from './src/components/Box';

export default function App() {
  return (
    <View style={estilos.container}>
      <Header />
      <View style={estilos.content}>
        <View style={estilos.contContent}>
          <Box />
          <Box />
        </View>
      </View>
      <Footer />
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 2,
    backgroundColor: '#9bc7b1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 8,
    marginTop: '30px',
  },
  contContent: {
    gap: '30px'
  }
});
