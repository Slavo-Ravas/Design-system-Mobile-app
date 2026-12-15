const preset = require('jest-expo/jest-preset');

/** Runs the tests of both the app and the component library. */
module.exports = {
  preset: 'jest-expo',
  roots: ['<rootDir>/src', '<rootDir>/../../packages/mobile-ui/src'],
  // Worklets and Reanimated run natively. Their resolver picks the versions meant for tests.
  resolver: 'react-native-reanimated/jest/resolver.js',
  // Uniwind ships untranspiled code, so it has to be compiled for the tests.
  transformIgnorePatterns: preset.transformIgnorePatterns.map((p) => p.replace('(?!', '(?!uniwind|')),
  moduleNameMapper: {
    '\\.css$': '<rootDir>/jest/empty.js',
    // Jest needs the CommonJS build of the icons.
    '^lucide-react-native$': require.resolve('lucide-react-native'),
  },
};
