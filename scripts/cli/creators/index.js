const { createWebComponent, createNativeComponent } = require('./component');
const { createWebTest, createNativeTest } = require('./test');
const { createDoc, createLabNativePage } = require('./doc');
const { createComponentTheme } = require('./theme');

module.exports = {
  createWebComponent,
  createNativeComponent,
  createDoc,
  createLabNativePage,
  createWebTest,
  createNativeTest,
  createComponentTheme,
};
