/**
 * Who this build is for. `client`: only the prototypes marked ready, without the sample app, the library and the tools.
 * Otherwise the whole app. Set when the app is built (`eas.json`, `npm run ios:client`), it cannot change later.
 */
export const isClientPreview = process.env.EXPO_PUBLIC_AUDIENCE === 'client';
