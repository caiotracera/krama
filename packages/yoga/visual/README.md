# Visual tests

They open each Web component in a browser, in the v3 theme, and compare it with the images in `baseline/`. They also run [axe](https://github.com/dequelabs/axe-core) on the same examples and compare the problems with `baseline/<Component>/accessibility.json`.

The baseline was recorded from the styled-components version. While components move to Tailwind CSS, it shows what changed by accident.

## Run

You need Docker. The browser always runs in the Playwright image, because fonts and antialiasing depend on the machine. The first run downloads about 1 GB.

```bash
yarn test:visual                       # every component
yarn test:visual -g "(Tag|Button)$"    # some components
```

When something fails, open `packages/yoga/visual/.output/report/index.html`. It shows the expected image, the new one and the difference, and lists the axe problems with the elements that have them. In CI, download the `visual-report` artifact of the run.

## Update the baseline on purpose

```bash
yarn test:visual --update-snapshots=changed -g "Tag$"
```

Then look at every changed image in `git diff` before you commit, and explain the change in the pull request. The command accepts whatever it finds, new accessibility problems too: check that no count in `accessibility.json` goes up. When you fix a problem, the test also fails until you update the file, so the list never gets out of date.

If you rename or remove an example, delete its image.

## Add or change an example

`examples/<Component>.jsx` has the examples of one component. Each named export is one image. The test fails for a component that has no file there.

An example is a React component. To do something before the image is taken, set a [Playwright selector](https://playwright.dev/docs/locators) on it:

```jsx
export const Open = () => <Dropdown label="Activity" options={options} />;
Open.click = 'role=button';
```

| Property                  | Effect                                          |
| ------------------------- | ----------------------------------------------- |
| `click`, `hover`, `focus` | Does that to the element                        |
| `press`                   | Holds the mouse button down on the element      |
| `mobile`                  | Uses a 375 by 667 window instead of 1280 by 720 |

Prefer selectors by role or text. Class names change when a component is migrated.

Give each example the labels that its props allow, so that axe reports problems of the component and not of the example.

## What they do not cover

- Animations are stopped, so only their final or first frame is recorded.
- Axe finds only part of the accessibility problems. Test the keyboard by hand, or in the tests of the component.
- Axe rules that judge a whole page are off.
