const {
  componentIndex,
  webIndex,
  webComponent,
  nativeComponent,
} = require('../templates');
const { createDirectory, createFile } = require('../utils');

const createWebComponent = (name, { base, web }) => {
  createDirectory([web]);

  createFile(`${web}/index.ts`, webIndex(name));
  createFile(`${web}/${name}.tsx`, webComponent(name));

  createFile(`${base}/${name}/index.ts`, webIndex(name, 'web'));
};

const createNativeComponent = (name, { base, native }) => {
  createDirectory([native]);

  createFile(`${native}/index.js`, componentIndex(name));
  createFile(`${native}/${name}.jsx`, nativeComponent(name));

  createFile(`${base}/${name}/index.native.js`, componentIndex(name, 'native'));
};

module.exports = { createWebComponent, createNativeComponent };
