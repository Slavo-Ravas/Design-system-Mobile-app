export type ToastOptions = {
  title: string;
  description?: string;
  type?: 'default' | 'success' | 'info' | 'warning' | 'error' | 'loading';
  /** One short action, such as Undo. */
  action?: { label: string; onPress: () => void; variant?: 'default' | 'secondary' };
  /** Milliseconds. By default 4 seconds, 8 with an action. `loading` stays until it is replaced or dismissed. */
  duration?: number;
};

type Shown = ToastOptions & { id: number };

let current: Shown | null = null;
let lastId = 0;
const listeners = new Set<() => void>();
const set = (next: Shown | null) => {
  current = next;
  listeners.forEach((listener) => listener());
};

/** Shows a short message over any screen. A new message replaces the one on screen. Returns its id. */
export function toast(options: ToastOptions) {
  lastId += 1;
  set({ ...options, id: lastId });
  return lastId;
}

/** Hides the message. With an id only if that one is still on screen. */
toast.dismiss = (id?: number) => {
  if (current && (id === undefined || current.id === id)) set(null);
};

/** For Toaster only. */
export const toastStore = {
  subscribe: (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  get: () => current,
};
