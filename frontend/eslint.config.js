import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import {defineConfig, globalIgnores} from 'eslint/config'
import stylistic from '@stylistic/eslint-plugin'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: {ecmaFeatures: {jsx: true}},
    },
    plugins: {
      '@stylistic': stylistic,
    },
    rules: {
      '@stylistic/object-curly-spacing': ['error', 'never'],
      '@stylistic/brace-style': ['error', '1tbs'],
    },
  },
])
