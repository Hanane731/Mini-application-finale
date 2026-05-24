import React, { useEffect, useState } from 'react';
import {View, Text,FlatList,Image,StyleSheet,} from 'react-native';
import { getMealsByCategory } from '../services/api';
export default function MealsScreen({ route }) {
  const { category } = route.params;
  const [meals, setMeals] = useState([]);
  useEffect(() => {
    loadMeals();
  }, []);
  const loadMeals = async () => {
    const data = await getMealsByCategory(category);
    setMeals(data.meals);};
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.strMealThumb }} style={styles.image}/>
      <Text style={styles.title}>{item.strMeal}</Text>
    </View>);
  return (
    <View style={styles.container}>
      <FlatList data={meals} renderItem={renderItem} keyExtractor={(item) => item.idMeal}/>
    </View>);}
const styles = StyleSheet.create({
  container: {flex: 1,backgroundColor: '#fff',padding: 10,},
  card: { backgroundColor: '#f5f5f5', borderRadius: 12, marginBottom: 15, overflow: 'hidden',},
  image: { width: '100%', height: 180,},
  title: { fontSize: 18, fontWeight: 'bold', padding: 10,
  },
});