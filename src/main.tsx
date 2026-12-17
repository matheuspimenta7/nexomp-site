import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import '@fontsource/public-sans/latin-200.css';
import '@fontsource/public-sans/latin-300.css';
import '@fontsource/public-sans/latin-400.css';
import '@fontsource/public-sans/latin-500.css';
import '@fontsource/public-sans/latin-600.css';
import '@fontsource/public-sans/latin-700.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import '@fontsource/ibm-plex-mono/latin-600.css';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
