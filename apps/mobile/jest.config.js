/** Runs the tests of both the app and the component library. */
module.exports = {
  preset: 'jest-expo',
  roots: ['<rootDir>/src', '<rootDir>/../../packages/mobile-ui/src'],
  moduleNameMapper: { '\\.css$': '<rootDir>/jest/empty.js' },
};
