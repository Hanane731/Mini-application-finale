import {View,Text,Image,TouchableOpacity,StyleSheet} from 'react-native';
import { useContext } from 'react';
import { ThemeContext } from '../Context/ThemeContext';
export default function MealCard({ item, onPress }) {
const {dark,toggleTheme}=useContext(ThemeContext)
  return (
    <TouchableOpacity style={dark ? styles.card_dark:styles.card} onPress={onPress}>
      <Image source={{ uri: item.strMealThumb }} style={styles.image}/>
       <Text style={dark ? styles.title_dark:styles.title}>
        {item.strMeal}
      </Text>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  card: {flex: 1,backgroundColor: '#fff',margin: 8,borderRadius: 15,overflow: 'hidden',elevation: 3},
  card_dark: {flex: 1,backgroundColor: 'rgb(31, 30, 30)',margin: 8,borderRadius: 15,overflow: 'hidden',elevation: 3},
  image: { width: '100%', height: 120},
  title: {padding: 10,fontWeight: 'bold'},
  title_dark: {padding: 10,fontWeight: 'bold',color:'#fff'}
});