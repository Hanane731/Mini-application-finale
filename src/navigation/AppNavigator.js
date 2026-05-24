import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import MealsScreen from '../screens/MealsScreen';
import SearchScreen from '../screens/SearchScreen';
import DetailsScreen from '../screens/DetailsScreen';
import { useContext } from 'react';
import { ThemeContext } from '../Context/ThemeContext';
const Stack = createNativeStackNavigator();
export default function AppNavigator() {
    const {dark,toggleTheme}=useContext(ThemeContext);
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerStyle: {backgroundColor: dark ? '#000' : '#fff'},
    headerTintColor: dark ? '#fff' : '#000'}}>
        <Stack.Screen name="Categories" component={HomeScreen}/>
        <Stack.Screen name="Meals" component={MealsScreen}/>
        <Stack.Screen name="Search" component={SearchScreen}/>
        <Stack.Screen name="Details" component={DetailsScreen}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}