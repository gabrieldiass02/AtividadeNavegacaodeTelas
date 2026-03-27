import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function HomeScreen({ navigation }) {
    return (
      <View style= {styles.container}>
        <Text style= {styles.titulo}>Home do Atacadão</Text>
        <Text style = {styles.paragrafo}>Bem-vindo ao Atacadão!</Text>
        <Text style = {styles.paragrafoDois}>Aqui você encontra os melhores preços em produtos para o seu dia a dia e para o seu negócio. Aproveite nossas ofertas e compre com praticidade!</Text>
        <Text style = {styles.paragrafo}></Text>
        <TouchableOpacity style = {styles.botao} onPress={() => navigation.navigate('About')}>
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
    marginBottom: 10,
  },

  paragrafoDois: {
    fontSize: 17,
    fontFamily: 'Arial',
    marginBottom: 40,
    textAlign: 'center',    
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