const fs = require('node:fs');
const path = require('node:path');

const nativeInstalled = fs.existsSync(
  path.resolve(__dirname, '../../packages/labnative/node_modules/react-native'),
);

module.exports = { nativeInstalled };
