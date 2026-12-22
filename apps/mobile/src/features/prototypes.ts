import type { Href } from 'expo-router';

export type Prototype = {
  /** The folder in `src/app`, e.g. `orb-142-trip-report`. */
  name: string;
  title: string;
  /** One sentence for the client: what they can do in it. */
  description: string;
  /** Its first screen. `scripts/new-prototype.mjs` starts with All states; change it before `ready`. */
  start: Href;
  /** True once the designer says the client may see it. A client's build lists only these. */
  ready: boolean;
};

/** Every prototype in the app, newest last. `scripts/new-prototype.mjs` adds a line. */
export const prototypes: Prototype[] = [
  { name: 'book-a-room', title: 'Book a room', description: '', start: '/book-a-room/states', ready: false },
];
