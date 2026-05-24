import { View, FlatList, ActivityIndicator, Text, StyleSheet} from 'react-native';
import { useState, useRef } from 'react';
import api from '../services/api';
import SearchBar from '../components/SearchBar';
import MealCard from '../components/MealCard';
import { useContext } from 'react';
import { ThemeContext } from '../Context/ThemeContext';
export default function SearchScreen({ navigation }) {
  const [text, setText] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const {dark,toggleTheme}=useContext(ThemeContext);
  const requestId = useRef(0);
  async function searchMeal(value) {
    setText(value);
    const id = ++requestId.current;
    if (value.length <= 0) {
      setResults([]);
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const response = await api.get(`search.php?s=${value}`);
      if (id !== requestId.current) return;
      setResults(response.data.meals || []);
    } catch (error) {
      console.log(error);
      if (id !== requestId.current) return;
      setResults([]);
    } finally {
      if (id === requestId.current) {
        setLoading(false);
      }
    }
  }
  return (
    <View style={dark?styles.container_dark:styles.container}>
      <SearchBar value={text} onChange={searchMeal} />
      {loading ? (
        <ActivityIndicator size="large" color="red" style={{ marginTop: 30 }}/>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => item.idMeal}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => (
            <MealCard
              item={item}
              onPress={() =>
                navigation.navigate('Details', { meal: item })
              }
            />
          )}
          ListEmptyComponent={
            text.length > 2 ? (
              <View style={styles.empty}>
                <Text>Aucun résultat trouvé</Text>
              </View>
            ) : null
          }
        />
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {flex: 1,padding: 10},
  container_dark: {flex: 1,padding: 10,backgroundColor:"#787676"},
  empty: { marginTop: 20, alignItems: 'center'}
});