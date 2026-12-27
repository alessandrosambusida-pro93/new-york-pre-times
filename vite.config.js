import netlify from '@netlify/vite-plugin';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// Spengo i servizi Netlify che non uso, così l'avvio è più veloce.
const netlifyOptions = {
  blobs: { enabled: false },
  database: { enabled: false },
  edgeFunctions: { enabled: false },
};

// In locale Vite aggiunge alla pagina del codice che la mia protezione
// bloccherebbe. La tolgo solo qui: sul sito online resta sempre attiva.
const allowLocalDevelopment = {
  name: 'allow-local-development',
  configureServer(server) {
    server.middlewares.use((request, response, next) => {
      response.removeHeader('Content-Security-Policy');
      next();
    });
  },
};

// Attivo React e, in locale, anche le funzioni Netlify.
export default defineConfig(({ mode }) => ({
  plugins:
    // Durante i test non avvio Netlify, perché non mi serve.
    mode === 'test'
      ? [react()]
      : [react(), netlify(netlifyOptions), allowLocalDevelopment],
}));
