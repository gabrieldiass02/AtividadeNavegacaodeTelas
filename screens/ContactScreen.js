import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function ContactScreen({ navigation }) {
    return (
      <View style = {styles.container}>
        <Text style = {styles.titulo}>Contato</Text>
        <Text style = {styles.paragrafo}>Instagram: @atacadao
Facebook: Atacadão
YouTube: Atacadão
LinkedIn: Atacadão

Telefone (capitais): 4004-8899
Telefone (demais regiões): 0800 722 8472
SAC: 0800 704 0184

WhatsApp: (11) 4004-5626
E-mail: faleconosco@atacadao.com.br

Site: www.atacadao.com.br</Text>
        <TouchableOpacity style = {styles.botao} onPress={() => navigation.navigate('Final')}>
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