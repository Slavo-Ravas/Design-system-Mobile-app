import type { PrototypeState } from '../../lib/prototype-tools';

/** Every screen, variant and state of the prototype: what it shows and how it comes up in real use. */
export const states: PrototypeState[] = [
  // { title: 'List · Empty', description: 'No trips yet, the first visit.', href: '/book-a-room?state=empty' },
];

/** Screens with variants a, b and c (phase 4), e.g. '/book-a-room/list'. Empty once one variant is chosen. */
export const variantScreens: string[] = [];
