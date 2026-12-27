import '@fontsource-variable/libre-franklin/index.css';
import '@fontsource-variable/source-serif-4/index.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import App from './App.jsx';
import { createStore } from './app/store.js';
import './styles/global.css';

const store = createStore();

// Avvio l'app e uso StrictMode per scoprire gli errori durante lo sviluppo.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Rendo lo stato Redux disponibile in tutta l'app. */}
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
);
