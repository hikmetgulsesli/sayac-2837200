import { ThemeProvider } from './hooks/useTheme';
import HomePage from './pages/HomePage';
import './index.css';

export default function App() {
  return (
    <ThemeProvider>
      <HomePage />
    </ThemeProvider>
  );
}