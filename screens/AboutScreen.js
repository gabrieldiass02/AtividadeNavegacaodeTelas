import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function AboutScreen({ navigation }) {
    return (
      <View style = {styles.container}>
        <Text style = {styles.titulo}>Sobre o Atacadão</Text>
        <Text style = {styles.paragrafo}>O Atacadão é uma rede de atacado com grande variedade de produtos e preços baixos, atendendo tanto comerciantes quanto consumidores finais.</Text>
        <TouchableOpacity style = {styles.botao} onPress={() => navigation.navigate('Services')}>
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