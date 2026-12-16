/* global jest */
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);

// Gestures run natively, so they are tried on devices. In tests their content is only rendered.
jest.mock('react-native-gesture-handler', () => {
  const gesture = () => new Proxy({}, { get: (_, name) => (name === 'then' ? undefined : () => gesture()) });
  return {
    Gesture: { Pan: gesture, Tap: gesture, Race: gesture },
    GestureDetector: ({ children }) => children,
    GestureHandlerRootView: require('react-native').View,
  };
});

jest.mock('@react-native-async-storage/async-storage', () => require('@react-native-async-storage/async-storage/jest/async-storage-mock'));
