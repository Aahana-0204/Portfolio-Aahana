const js = require('@eslint/js');
const ts = require('typescript-eslint');
const globals = require('globals');
const hooks = require('eslint-plugin-react-hooks');
const refresh = require('eslint-plugin-react-refresh');
module.exports = ts.config(
  {
    ignores: [
      '**/dist/**',
      '**/node_modules/**',
      'coverage/**',
      'assets/**',
      'reports/**',
      'test-results/**',
      'playwright-report/**',
      '.vercel/**',
      'server/server.js',
    ],
  },
  js.configs.recommended,
  ...ts.configs.recommended,
  { languageOptions: { globals: { ...globals.node, ...globals.browser } } },
  { files: ['*.js', 'deploy/*.cjs'], rules: { '@typescript-eslint/no-require-imports': 'off' } },
  {
    files: ['client/src/**/*.{ts,tsx}'],
    plugins: { 'react-hooks': hooks, 'react-refresh': refresh },
    rules: {
      ...hooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['error', { allowConstantExport: true }],
    },
  },
);
