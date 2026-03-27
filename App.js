import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

// You can import supported modules from npm
import { Card } from 'react-native-paper';


// or any files within the Snack
import AssetExample from './components/AssetExample';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import AboutScreen from './screens/AboutScreen.js';
import ServicesScreen from './screens/ServicesScreen';
import ContactScreen from './screens/ContactScreen';
import FinalScreen from './screens/FinalScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
   <NavigationContainer>
   <Stack.Navigator>
   <Stack.Screen name="Home" component = {HomeScreen}/>
   <Stack.Screen name="About" component={AboutScreen}/>
   <Stack.Screen name="Services" component={ServicesScreen}/>
   <Stack.Screen name="Contact" component={ContactScreen}/>
   <Stack.Screen name="Final" component={FinalScreen}/>
   </Stack.Navigator>
   </NavigationContainer>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
