import js from '@eslint/js';
import globals from 'globals';

const noComments = {
  create(context) {
    return {
      Program() {
        context.sourceCode.getAllComments().forEach((comment) => {
          context.report({ loc: comment.loc, message: 'Comments are not allowed' });
        });
      }
    };
  }
};

export default [
  { ignores: ['mockup/', 'node_modules/'] },
  js.configs.recommended,
  {
    plugins: { portfolio: { rules: { 'no-comments': noComments } } },
    rules: {
      eqeqeq: 'error',
      'no-var': 'error',
      'prefer-const': 'error',
      'portfolio/no-comments': 'error'
    }
  },
  {
    files: ['script.js'],
    languageOptions: { sourceType: 'script', globals: globals.browser }
  },
  {
    files: ['visit-emails/*.js'],
    languageOptions: { globals: globals.serviceworker }
  }
];
