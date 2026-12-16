import { createContext } from 'react';

/** True inside a Bottom Sheet. Inputs use it to keep themselves above the keyboard. */
export const InSheetContext = createContext(false);

/** A sheet calls this when it opens, and the returned function when it closes. */
export const OpenSheetContext = createContext<() => () => void>(() => () => {});
