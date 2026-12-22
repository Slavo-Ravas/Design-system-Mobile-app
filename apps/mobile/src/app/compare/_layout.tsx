import { Slot } from 'expo-router';

/** Makes the checking screens one route, so `app/_layout.tsx` can leave all of them out of a client's build. */
export default function CompareLayout() {
  return <Slot />;
}
