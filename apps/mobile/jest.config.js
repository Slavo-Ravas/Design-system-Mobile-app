const preset = require('jest-expo/jest-preset');

/** Runs the tests of both the app and the component library. */
module.exports = {
  preset: 'jest-expo',
  setupFiles: ['<rootDir>/jest/setup.js'],
  roots: ['<rootDir>/src', '<rootDir>/../../packages/mobile-ui/src'],
  // The first run in a fresh copy compiles everything and can take longer than the default 5 s for one test.
  testTimeout: 30_000,
  // Worklets and Reanimated run natively. Their resolver picks the versions meant for tests.
  resolver: 'react-native-reanimated/jest/resolver.js',
  // Uniwind and FlashList ship untranspiled code, so they have to be compiled for the tests.
  transformIgnorePatterns: preset.transformIgnorePatterns.map((p) => p.replace('(?!', '(?!uniwind|@shopify/flash-list|')),
  moduleNameMapper: {
    // Gestures and layout do not run in tests. The mock renders what is inside the sheet.
    '^@gorhom/bottom-sheet$': '@gorhom/bottom-sheet/mock',
    '\\.css$': '<rootDir>/jest/empty.js',
    // Jest needs the CommonJS build of the icons.
    '^lucide-react-native$': require.resolve('lucide-react-native'),
  },
};
