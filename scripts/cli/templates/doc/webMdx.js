const webMdx = name =>
  `### Reference

Krama \`<${name} />\` description

### Usage

\`\`\`javascript
  <${name}>${name}</${name}>
\`\`\`

### Props

<PropsTable component="${name}" platform="web" />
`;

module.exports = webMdx;
