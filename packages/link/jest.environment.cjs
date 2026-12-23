// jest-environment-jsdom 30 still ships jsdom 26, which uses parse5 7 (DoS
// advisory, no 7.x fix). Jest's documented way to use a newer jsdom is this
// abstract environment with jsdom passed in.
const JSDOMEnvironment = require('@jest/environment-jsdom-abstract').default
const jsdom = require('jsdom')

module.exports = class LinkJSDOMEnvironment extends JSDOMEnvironment {
  constructor(config, context) {
    super(config, context, jsdom)
  }
}
