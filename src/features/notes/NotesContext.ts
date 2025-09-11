import { Context } from 'react';
import { createContext } from 'react';

import { NotesContextValue } from '@shared/types/types';

export const NotesContext: Context<NotesContextValue | null> =
  createContext<NotesContextValue | null>(null);
