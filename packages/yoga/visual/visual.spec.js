import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { expect, test } from '@playwright/test';

const source = path.join(__dirname, '../src');
const baseline = path.join(__dirname, 'baseline');
const pageUrl = pathToFileURL(path.join(__dirname, '.output/page/page.html'));

const desktop = { width: 1280, height: 720 };
const mobile = { width: 375, height: 667 };

const components = readdirSync(source).filter(name =>
  existsSync(path.join(source, name, 'web')),
);

// They judge a whole page, and an example is only a part of one.
const pageRules = [
  'bypass',
  'landmark-no-duplicate-banner',
  'landmark-one-main',
  'landmark-unique',
  'page-has-heading-one',
  'region',
];

/** Counts the axe problems by rule. Selectors would change with any markup. */
const summarize = violations =>
  Object.fromEntries(
    violations
      .map(({ id, impact, nodes }) => [`${id} (${impact})`, nodes.length])
      .sort(([a], [b]) => a.localeCompare(b)),
  );

for (const component of components) {
  test(component, async ({ page }, testInfo) => {
    const errors = [];
    const files = ['accessibility.json'];
    const problems = {};

    page.on('pageerror', error => errors.push(error.message));
    // Datepicker opens on the current month.
    await page.clock.setFixedTime('2026-01-15T12:00:00Z');
    await page.goto(pageUrl.href);

    const scenes = await page.evaluate(name => window.scenes[name], component);

    expect(scenes, `examples/${component}.jsx is missing`).toBeTruthy();

    for (const scene of scenes) {
      await test.step(scene.name, async () => {
        const image = `${scene.name}.png`;

        await page.setViewportSize(scene.mobile ? mobile : desktop);
        // A new page, so nothing is left from the previous example.
        await page.goto(pageUrl.href);
        await page.addScriptTag({ path: require.resolve('axe-core') });
        await page.evaluate(
          async names => {
            window.show(...names);
            await Promise.all([...document.fonts].map(font => font.load()));
          },
          [component, scene.name],
        );

        if (scene.click) await page.locator(scene.click).click();
        if (scene.hover) await page.locator(scene.hover).hover();
        if (scene.press) {
          await page.locator(scene.press).hover();
          await page.mouse.down();
        }
        if (scene.focus) await page.locator(scene.focus).focus();

        files.push(image);
        await expect
          .soft(page)
          .toHaveScreenshot([component, image], { fullPage: true });

        const { violations } = await page.evaluate(
          rules =>
            window.axe.run({
              rules: Object.fromEntries(
                rules.map(rule => [rule, { enabled: false }]),
              ),
            }),
          pageRules,
        );

        problems[scene.name] = summarize(violations);
        await testInfo.attach(`axe ${scene.name}`, {
          body: JSON.stringify(violations, null, 2),
          contentType: 'application/json',
        });
      });
    }

    expect
      .soft(`${JSON.stringify(problems, null, 2)}\n`)
      .toMatchSnapshot([component, 'accessibility.json']);
    expect(errors).toEqual([]);
    expect(
      readdirSync(path.join(baseline, component)).sort(),
      'delete the files that no example uses',
    ).toEqual(files.sort());
  });
}
