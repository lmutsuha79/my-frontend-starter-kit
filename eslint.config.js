import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // Never lint build output or coverage reports.
  globalIgnores(['dist', 'coverage']),
  {
    // Apply the rules below only to TypeScript source files.
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended, // core JS bugs: unused vars, unreachable code, ...
      tseslint.configs.recommended, // TypeScript rules, includes no-explicit-any
      reactHooks.configs.flat.recommended, // rules of hooks
      reactRefresh.configs.vite, // keep Vite hot reload working
    ],
    languageOptions: {
      ecmaVersion: 2023,
      globals: globals.browser, // window, document, ... are known globals
    },
  },
])
