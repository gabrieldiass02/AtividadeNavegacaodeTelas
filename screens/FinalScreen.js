import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function FinalScreen({ navigation }) {
    return (
      <View style = {styles.container}>
        <Text style = {styles.titulo}>Final</Text>
        <Text style = {styles.paragrafo}>Obrigado por navegar</Text>
        <TouchableOpacity style = {styles.botao} onPress={() => navigation.navigate('Home')}>
          <Text style = {styles.botaoTexto}>Voltar</Text>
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