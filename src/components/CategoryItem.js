import {
  TouchableOpacity,
  View,
  Text,
  Image,
  StyleSheet
} from 'react-native';
import { useContext } from 'react';
import { ThemeContext } from '../Context/ThemeContext';
export default function CategoryItem({
  item,
  selected,
  onPress
}) {
  const { dark, toggleTheme } = useContext(ThemeContext);
  return (<TouchableOpacity onPress={onPress} style={styles.wrapper}>
      <View style={[dark ? styles.card_dark:styles.card, selected && (dark ?  styles.selectedCard_dark:styles.selectedCard)]}>
        <Image source={{ uri: item.strCategoryThumb }} style={styles.image}/>
      </View>
      <Text style={[ dark ? styles.text_dark : styles.text, selected && (dark ? styles.selectedText_dark:styles.selectedText)]}>{item.strCategory}</Text>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
 wrapper: {
  width: 90,
  alignItems: 'center',
  marginRight: 15,
  paddingBottom: 15
},
  card: {
    width: 85,
    height: 85,
    backgroundColor: '#f2f2f2',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center'
  },
  card_dark: {
    width: 85,
    height: 85,
    backgroundColor: 'rgb(31, 30, 30)',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center'
  },
  selectedCard: {
    backgroundColor: 'red'
  },
   selectedCard_dark: {
    backgroundColor: '#fff'
  },
  image: {
    width: 55,
    height: 55,
    borderRadius: 30
  },
  text: {
   marginTop: 0,
   fontSize: 13,
   fontWeight: '600',
   color: 'black',
   textAlign: 'center'
},
 text_dark: {
   marginTop: 0,
   fontSize: 13,
   fontWeight: '600',
   color: '#fff',
   textAlign: 'center'
},
  selectedText: {
    color: 'red'
  },
  selectedText_dark: {
    color: '#fff'
  }
});