const getPaths = name => {
  const base = `${process.cwd()}/packages/yoga/src`;

  return {
    base,
    web: `${base}/${name}/web`,
    native: `${base}/${name}/native`,
    doc: {
      page: `${process.cwd()}/packages/docs/content/components/${name.toLowerCase()}.mdx`,
      native: `${process.cwd()}/packages/labnative/pages`,
    },
  };
};

module.exports = getPaths;
