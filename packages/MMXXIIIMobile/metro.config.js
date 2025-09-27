const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');
/**
 * Metro configuration for React Native
 * https://github.com/facebook/react-native	 * Metro configuration
 * https://reactnative.dev/docs/metro
 *	 *
 * @format	 * @type {import('metro-config').MetroConfig}
 */

const exclusionList = require('metro-config/src/defaults/exclusionList');
const {
  getMetroTools,
  getMetroAndroidAssetsResolutionFix,
} = require('react-native-monorepo-tools');
const monorepoMetroTools = getMetroTools();
const androidAssetsResolutionFix = getMetroAndroidAssetsResolutionFix();
console.log('*********watchFolders*********');
console.log(monorepoMetroTools.watchFolders);
console.log('*********blockList*********');
console.log(monorepoMetroTools.blockList);
console.log('*********extraNodeModules*********');
console.log(monorepoMetroTools.extraNodeModules);
console.log('*********androidAssetsResolutionFix.publicPath*********');
console.log(androidAssetsResolutionFix.publicPath);

const config = {};
module.exports = async () => {
  const config1 = await getDefaultConfig(__dirname);
  const {
    resolver: {sourceExts, assetExts},
  } = config1;

  const config = {
    transformer: {
      publicPath: androidAssetsResolutionFix.publicPath,
      // getTransformOptions: async () => ({
      //   transform: {
      //     experimentalImportSupport: false,
      //     // inlineRequires: false,
      //     inlineRequires: true,
      //   },
      // }),

      // SVG
      babelTransformerPath: require.resolve('react-native-svg-transformer'),
    },
    server: {
      // ...and to the server middleware.
      enhanceMiddleware: middleware => {
        return androidAssetsResolutionFix.applyMiddleware(middleware);
      },
    },
    // Add additional Yarn workspace package roots to the module map.
    // This allows importing importing from all the project's packages.
    watchFolders: monorepoMetroTools.watchFolders,
    resolver: {
      // Ensure we resolve nohoist libraries from this directory.
      blockList: exclusionList(monorepoMetroTools.blockList),
      extraNodeModules: monorepoMetroTools.extraNodeModules,
      // SVG
      assetExts: assetExts.filter(ext => ext !== 'svg'),
      sourceExts: [...sourceExts, 'svg'],
    },
  };
  return mergeConfig(config1, config);
};
// module.exports = mergeConfig(getDefaultConfig(__dirname), config);

// mergeConfig(getDefaultConfig(__dirname), config);

// const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

// /**
//  * Metro configuration
//  * https://reactnative.dev/docs/metro
//  *
//  * @type {import('metro-config').MetroConfig}
//  */
// const config = {};

// module.exports = mergeConfig(getDefaultConfig(__dirname), config);
