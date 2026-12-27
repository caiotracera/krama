const yargs = require('yargs');
const { getPaths, editIndexFiles } = require('./utils');
const {
  createWebComponent,
  createNativeComponent,
  createWebTest,
  createNativeTest,
  createDoc,
  createLabNativePage,
  createComponentTheme,
} = require('./creators');

const cli = ({ name, web, native }) => {
  const paths = getPaths(name);

  if (web) {
    createWebComponent(name, paths);
    createWebTest(name, paths);
    createDoc(name, paths, 'web');
    editIndexFiles(name, paths, 'web');
  }

  if (native) {
    createNativeComponent(name, paths);
    createNativeTest(name, paths);
    createDoc(name, paths, 'native');
    createLabNativePage(name, paths);
    editIndexFiles(name, paths, 'native');
  }

  if (!web && !native) {
    createWebComponent(name, paths);
    createWebTest(name, paths);
    createNativeComponent(name, paths);
    createNativeTest(name, paths);
    createDoc(name, paths);
    createLabNativePage(name, paths);
    editIndexFiles(name, paths);
  }

  // Web components take their values from the tokens in CSS.
  if (native || !web) {
    createComponentTheme(name, paths);
  }
};

const init = () =>
  yargs
    .scriptName('new')
    .command(
      '* [name]',
      'creates a new component',
      yarg => {
        yarg.positional('name', {
          describe: 'component name',
          default: null,
        });
      },
      argv => {
        cli(argv);
      },
    )
    .option('web', {
      alias: 'w',
      type: 'boolean',
      description: 'Creates only web component.',
    })
    .option('native', {
      alias: 'n',
      type: 'boolean',
      description: 'Creates only native component.',
    }).argv;

init();
