const LANGUAGES = { web: 'jsx live', native: 'jsx' };
const TITLES = { web: 'Web', native: 'Native' };

/** The sections of one platform. `level` is the level of their headings. */
const sections = (name, platform, level) => `${level} Reference

Krama \`<${name} />\` description

${level} Usage

\`\`\`${LANGUAGES[platform]}
<${name} />
\`\`\`

${level} Props

<PropsTable component="${name}" platform="${platform}" />`;

const tab = (name, platform) => `<Platform name="${TITLES[platform]}">

## ${TITLES[platform]}

${sections(name, platform, '###')}

</Platform>`;

const doc = (name, platform) => `---
title: ${name}
description: ${name} description
---

${
  platform
    ? sections(name, platform, '##')
    : `<Platforms>
${tab(name, 'web')}
${tab(name, 'native')}
</Platforms>`
}
`;

module.exports = doc;
