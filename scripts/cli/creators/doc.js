const { doc, labNative } = require('../templates');
const { createFile } = require('../utils');

/** Without a platform, the page has one tab for Web and one for Native. */
const createDoc = (name, { doc: { page } }, platform) =>
  createFile(page, doc(name, platform));

const createLabNativePage = (name, { doc: { native } }) =>
  createFile(`${native}/${name}.jsx`, labNative(name));

module.exports = { createDoc, createLabNativePage };
