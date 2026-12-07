const { dirname, resolve } = require('node:path');
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const appRoot = dirname(module.filename);
module.exports = mergeConfig(getDefaultConfig(appRoot), {
  watchFolders: [resolve(appRoot, '../..')],
});
