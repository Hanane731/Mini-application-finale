import {View,TextInput,StyleSheet} from 'react-native';
import { useContext } from 'react';
import {ThemeContext} from '../Context/ThemeContext';

export default function SearchBar({ value, onChange }) {
    const {dark,toggleTheme}=useContext(ThemeContext)
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Rechercher un plat"
        placeholderTextColor={dark ? '#aaa' : '#888'}
        value={value}
        onChangeText={onChange}
        style={dark?styles.input_dark:styles.input}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    marginVertical: 10
  },
 
  input: {
    backgroundColor: '#fff',padding: 15,borderRadius: 15
  },
 input_dark: {
  backgroundColor: '#1a1a1a',
  padding: 15,
  borderRadius: 15,
  color: '#fff',
  borderWidth: 1,
  borderColor: '#333',
  overflow: 'hidden'
}
});