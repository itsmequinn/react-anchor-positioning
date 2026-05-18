import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'
import stylistic from '@stylistic/eslint-plugin'

export default defineConfig( [
  globalIgnores( [ '**/dist' ] ),
  {
    files : [ '**/*.{ts,tsx,js,jsx}' ],
    extends : [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
      stylistic.configs.recommended,
    ],
    languageOptions : {
      globals : globals.browser,
    },
    plugins : {
      '@stylistic' : stylistic,
    },
    rules : {
      '@stylistic/semi' : [ 'error', 'never' ],
      '@stylistic/array-bracket-spacing' : [ 'error', 'always' ],
      '@stylistic/brace-style' : [ 'error', '1tbs' ],
      '@stylistic/array-element-newline' : [ 'error', 'consistent' ],
      '@stylistic/comma-dangle' : [ 'error', 'always-multiline' ],
      '@stylistic/comma-spacing' : [ 'error', { before : false, after : true } ],
      '@stylistic/function-call-argument-newline' : [ 'error', 'consistent' ],
      '@stylistic/key-spacing' : [ 'error', { beforeColon : true, afterColon : true } ],
      '@stylistic/object-property-newline' : [ 'error', { allowAllPropertiesOnSameLine : true } ],
      '@stylistic/space-in-parens' : [ 'error', 'always' ],
      '@stylistic/type-annotation-spacing' : [ 'error', { before : true, after : true } ],
    },
  },
] )
