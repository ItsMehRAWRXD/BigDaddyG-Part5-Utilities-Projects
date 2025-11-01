// tools/launchCopilot.js
const { routePayload } = require('../core/payloadRouter');

const input = process.argv.slice(2).join(' ') || 'hello world';
routePayload(input, 'copilot').then(res => {
  console.log('Result:', res);
}).catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
