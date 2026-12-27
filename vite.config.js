import netlify from '@netlify/vite-plugin';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// Spengo i servizi Netlify che non uso, così l'avvio è più veloce.
const netlifyOptions = {
  aiGateway: { enabled: false },
  blobs: { enabled: false },
  database: { enabled: false },
  edgeFunctions: { enabled: false },
};

// Attivo React e, in locale, anche le funzioni Netlify.
export default defineConfig(({ mode }) => ({
  // Durante i test non avvio Netlify, perché non mi serve.
  plugins: mode === 'test' ? [react()] : [react(), netlify(netlifyOptions)],
}));
