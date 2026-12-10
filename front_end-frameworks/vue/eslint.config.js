import js from '@eslint/js'
import globals from 'globals'
import pluginVue from 'eslint-plugin-vue'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,vue}'],
    extends: [
      js.configs.recommended,
      pluginVue.configs['flat/essential'],
    ],
    languageOptions: {
      globals: globals.browser,
    },
    rules: {
      // Single-word names (Header, Hero, Footer...) are kept to match the React version
      'vue/multi-word-component-names': 'off',
    },
  },
])
