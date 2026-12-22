import { Rule } from 'html-validate';

class NoComments extends Rule {
  setup() {
    this.on('token', ({ token }) => {
      if (token.data[0]?.startsWith('<!--')) {
        this.report(null, 'Comments are not allowed', token.location);
      }
    });
  }
}

export default {
  root: true,
  plugins: [{ name: 'portfolio', rules: { 'portfolio/no-comments': NoComments } }],
  extends: ['html-validate:recommended', 'html-validate:document'],
  rules: {
    'heading-level': 'error',
    'portfolio/no-comments': 'error',
    'require-sri': 'off'
  }
};
