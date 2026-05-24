import AppNavigator from './src/navigation/AppNavigator';
import { ThemeProvider } from './src/Context/ThemeContext';
export default function App() {
  return (
    <ThemeProvider>
      <AppNavigator />
    </ThemeProvider>
  );
}