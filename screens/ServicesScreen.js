import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function ServicesScreen({ navigation }) {
    return (
      <View style = {styles.container}>
        <Text style = {styles.titulo}>Nossos Serviços</Text>
        <Text style = {styles.paragrafo}>O Atacadão oferece uma ampla variedade de produtos com preços acessíveis, além de compras em grandes volumes, opções para comerciantes e facilidades que tornam a experiência mais prática e econômica.</Text>
        <TouchableOpacity style = {styles.botao} onPress={() => navigation.navigate('Contact')}>
          <Text style = {styles.botaoTexto}>Próximo</Text>
        </TouchableOpacity>


      </View>

    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFA16E',
    padding: 25,
  },

  titulo: {
    fontSize: 35,
    marginBottom: 20,
    fontFamily: 'Arial',
    fontWeight: 'bold',
  },

  paragrafo: {
    fontSize: 17,
    fontFamily: 'Arial',
    marginBottom: 40,
    textAlign: 'center'
  },

  botao: {
    backgroundColor: '#004724',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },

  botaoTexto: {
    fontSize: 20,
    fontFamily: 'Arial',
    color: 'white'
  }
}


)