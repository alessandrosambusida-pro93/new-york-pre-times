import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Attivo React, così Vite capisce la sintassi JSX.
export default defineConfig({
  plugins: [react()],
});
