const fs = require('fs');
const path = require('path');

const nativeInstalled = fs.existsSync(
  path.resolve(__dirname, '../../packages/labnative/node_modules/react-native'),
);

module.exports = { nativeInstalled };
