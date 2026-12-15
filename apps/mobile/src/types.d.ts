declare module '*.css';

// Storybook's generated file uses Metro's require.context.
interface NodeRequire {
  context: (path: string, recursive?: boolean, filter?: RegExp) => any;
}
