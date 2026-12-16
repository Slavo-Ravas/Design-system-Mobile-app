import { createContext } from 'react';

/** True inside a Bottom Sheet. Inputs use it to keep themselves above the keyboard. */
export const InSheetContext = createContext(false);
