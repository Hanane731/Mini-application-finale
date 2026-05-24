import {View,Text,FlatList,StyleSheet,ActivityIndicator} from 'react-native';
import { useEffect, useState, useLayoutEffect } from 'react';
import api from '../services/api';
import CategoryItem from '../components/CategoryItem';
import MealCard from '../components/MealCard';
import Ionicons from '@expo/vector-icons/Ionicons';
import { TouchableOpacity } from 'react-native';
import { useContext } from 'react';
import { ThemeContext } from '../Context/ThemeContext';
export default function HomeScreen({ navigation }) {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Beef');
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const { dark, toggleTheme } = useContext(ThemeContext);
 useLayoutEffect(() => {
  navigation.setOptions({
    headerRight: () => (
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>

        {/* SEARCH ICON */}
        <TouchableOpacity
          onPress={() => navigation.navigate('Search')}
          style={{ marginRight: 15 }}
        >
          <Ionicons name="search" size={24} color={dark?"#fff":"#000" }/>
        </TouchableOpacity>

        {/* THEME ICON */}
        <TouchableOpacity onPress={toggleTheme}>
          <Ionicons
            name={dark ? "sunny" : "moon"}
            size={24}
            color={dark?"#fff":"#000" }
          />
        </TouchableOpacity>

      </View>
    ),
  });
}, [navigation, dark]);
  async function getCategories() {
    try {
      const response = await api.get('categories.php');
      setCategories(response.data.categories);
    } catch (error) {
      console.log(error);
    }
  }
  async function getMeals(category) {
    try {
      const response = await api.get(`filter.php?c=${category}`);
      setMeals(response.data.meals);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }
  function selectCategory(category) {
    setSelectedCategory(category);
    setMeals([]);      
    setLoading(true);  
    getMeals(category);
  }
  useEffect(() => {
    getCategories();
    getMeals(selectedCategory);
  }, []);
  return (
    <View style={dark ? styles.container_dark : styles.container}>
      <FlatList data={meals} numColumns={2} keyExtractor={(item) => item.idMeal} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20, paddingHorizontal: 5}}
      ListHeaderComponent={
          <>
            <View style={styles.categoryContainer}>
              <FlatList horizontal data={categories} keyExtractor={(item) => item.idCategory} showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 5 }} renderItem={({ item }) => (
                  <CategoryItem item={item} selected={selectedCategory === item.strCategory} onPress={() => selectCategory(item.strCategory)}/>
                )}
              />
            </View>
            <Text style={dark ? styles.title_dark : styles.title} >
              Plats de la catégorie : {selectedCategory}
            </Text>
            {loading && (
              <ActivityIndicator size="large" color="red" style={{ marginVertical: 15 }}/>)}
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <MealCard
              item={item}
              onPress={() =>
                navigation.navigate('Details', { meal: item })
              }
            />
          </View>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {flex: 1,backgroundColor: '#fff'},
  container_dark: {flex: 1,backgroundColor: '#000'},
  categoryContainer: { marginTop: 5, marginBottom: 10},
  title: { fontSize: 22,fontWeight: 'bold',marginBottom: 15,paddingHorizontal: 5},
  title_dark: {color:'#fff', fontSize: 22,fontWeight: 'bold',marginBottom: 15,paddingHorizontal: 5},
  cardWrapper: {flex: 1,margin: 5}
});