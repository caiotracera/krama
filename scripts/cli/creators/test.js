const { webTest, nativeTest } = require('../templates');
const { createFile } = require('../utils');

const createWebTest = (name, { web }) =>
  createFile(`${web}/${name}.test.tsx`, webTest(name));
const createNativeTest = (name, { native }) =>
  createFile(`${native}/${name}.test.jsx`, nativeTest(name));

module.exports = { createWebTest, createNativeTest };
