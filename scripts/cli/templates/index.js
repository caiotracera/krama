const { indexMdx, webMdx, nativeMdx } = require('./doc');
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
  indexMdx,
  webMdx,
  nativeMdx,
  labNative,
  webTest,
  nativeTest,
  componentIndex,
  webIndex,
  webComponent,
  nativeComponent,
  theme,
};
