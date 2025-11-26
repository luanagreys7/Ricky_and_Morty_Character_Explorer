import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import CharactersListScreen from 'src/screens/CharactersListScreen.js';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="CharactersListScreen">
        <Stack.Screen name="CharactersListScreen" component={CharactersListScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
