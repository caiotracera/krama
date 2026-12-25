import React from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { ThemeProvider, v3theme } from '@kramaui/react';
// Written by build.mjs: every file of examples/, by component name.
import examples from 'examples';

const toScene = ([name, { click, hover, press, focus, mobile = false }]) => ({
  name,
  click,
  hover,
  press,
  focus,
  mobile,
});

// What the test reads to know which images to take.
window.scenes = Object.fromEntries(
  Object.entries(examples).map(([component, scenes]) => [
    component,
    Object.entries(scenes).map(toScene),
  ]),
);

const root = createRoot(document.getElementById('root'));

window.show = (component, scene) => {
  const Scene = examples[component][scene];

  flushSync(() =>
    root.render(
      <ThemeProvider theme={v3theme}>
        <Scene />
      </ThemeProvider>,
    ),
  );
};
