const handleItems = edges => ({
  items: edges
    .map(
      ({
        node: {
          fields: { slug },
        },
      }) => slug,
    )
    .filter(slug => slug !== '/')
    .sort(),
});

const handleNavigation = (edges, items) =>
  items.map(slug => {
    if (slug) {
      const {
        node: {
          fields: { title, slug: slugFlield, linkable, order, open },
        },
      } = edges.find(
        ({
          node: {
            fields: { slug: slugNode },
          },
        }) => slugNode === slug,
      );

      return { title, url: slugFlield, linkable, order, open };
    }
    return null;
  });

export { handleItems, handleNavigation };
