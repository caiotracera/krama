/**
 * Metro configuration for React Native
 * https://github.com/facebook/react-native
 *
 * @format
 */

const path = require('path');
const { getDefaultConfig } = require('metro-config');
const exclusionList = require('metro-config/src/defaults/exclusionList');

const reactNativeLib = path.resolve(__dirname, '../', '../');

module.exports = (async () => {
  const {
    resolver: { assetExts },
  } = await getDefaultConfig();

  return {
    watchFolders: [
      path.resolve(__dirname, '../../', 'node_modules'),
      `${reactNativeLib}/packages/yoga`,
      `${reactNativeLib}/packages/icons`,
      `${reactNativeLib}/packages/illustrations`,
      `${reactNativeLib}/packages/tokens`,
      `${reactNativeLib}/packages/common`,
      `${reactNativeLib}/packages/system`,
    ],
    resolver: {
      // pnpm links the workspace packages with symlinks.
      unstable_enableSymlinks: true,
      // Native-only dependencies of packages/yoga are installed here.
      nodeModulesPaths: [path.resolve(__dirname, 'node_modules')],
      extraNodeModules: {
        'react-native': path.resolve(__dirname, 'node_modules/react-native'),
        'react-native-svg': path.resolve(
          __dirname,
          'node_modules/react-native-svg/lib/commonjs',
        ),
        react: path.resolve(__dirname, 'node_modules/react'),
      },
      exclusionListRE: exclusionList([
        new RegExp(
          `${reactNativeLib}/node_modules/(.*)/node_modules/react-native/.*`,
        ),
        new RegExp(`${reactNativeLib}/node_modules/react-native/.*`),
        new RegExp(`${reactNativeLib}/node_modules/react/.*`),
        new RegExp(`${reactNativeLib}/packages/*.*/*.test.*`),
      ]),
      assetExts: assetExts.filter(ext => ext !== 'svg'),
      sourceExts: ['jsx', 'js', 'svg', 'ts', 'tsx', 'json'],
    },
    transformer: {
      babelTransformerPath: require.resolve('./customTransformer.js'),
      getTransformOptions: async () => ({
        transform: {
          experimentalImportSupport: false,
          inlineRequires: true,
        },
      }),
    },
  };
})();
