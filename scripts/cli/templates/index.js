const doc = require('./doc');
const {
  componentIndex,
  webIndex,
  webComponent,
  nativeComponent,
} = require('./component');
const labNative = require('./labnative');
const { webTest, nativeTest } = require('./test');
const theme = require('./theme');

module.exports = {
  doc,
  labNative,
  webTest,
  nativeTest,
  componentIndex,
  webIndex,
  webComponent,
  nativeComponent,
  theme,
};
