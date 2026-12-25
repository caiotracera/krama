<p align="center">
  <img src="../doc/src/images/krama-banner.png" alt="Krama" />
</p>

[![All Contributors](https://img.shields.io/badge/all_contributors-4-orange.svg?style=flat-square)](#contributors)

A React and React Native design system, based on the open source Yoga design system by Gympass.

### What does it mean?

> Krama is Sanskrit for step-by-step progression. In yoga, it is the order that takes a practice from one stage to the next.

## Getting started

Krama follows design guidelines specification, we developed a React and React Native UI library that contains a set of high quality components that defines our interfaces.

### Installing

In order to install our design-system just run:

```sh
yarn add @kramaui/react

// or

npm install @kramaui/react
```

### Usage

Import the stylesheet once, where your web application starts:

```
import '@kramaui/react/styles.css';
```

An important point in using it is that your whole application must be wrapped in our `ThemeProvider` component:

```
import { ThemeProvider, Button } from '@kramaui/react';

const App = () => (
  <ThemeProvider>
    <Button>Find an activity</Button>
  </ThemeProvider>
);
```
