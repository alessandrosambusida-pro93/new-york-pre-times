import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";

export default defineConfig([
  // Escludo le cartelle generate in automatico.
  globalIgnores(["dist", "coverage", ".netlify"]),

  // Controllo il codice React che gira nel browser.
  {
    files: ["src/**/*.{js,jsx}"],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },

  // Controllo le funzioni Netlify e le configurazioni, che girano in Node.
  {
    files: ["netlify/**/*.js", "*.config.js"],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
  },

  // Lascio a Prettier le regole di stile, per evitare conflitti.
  prettier,
]);
