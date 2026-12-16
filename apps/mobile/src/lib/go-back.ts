import { router } from 'expo-router';

/** A screen opened from a link or a notification has nothing behind it, so it goes to the overview. */
export const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));
