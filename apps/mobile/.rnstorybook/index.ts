// Keep this import first: it sets up polyfills that must run before any other Storybook package loads.
import { view } from './storybook.requires';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { registerRootComponent } from 'expo';

// In Storybook mode this file replaces the app, so it has to register itself.
registerRootComponent(
  view.getStorybookUI({
    storage: { getItem: AsyncStorage.getItem, setItem: AsyncStorage.setItem },
  }),
);
