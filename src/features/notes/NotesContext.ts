import { Context } from 'react';
import { createContext } from 'react';

import { NotesData } from '@shared/types/types';
import { mocksData } from '@shared/mocks/mocks';

export const NotesContext: Context<NotesData[] | null> = createContext<
  NotesData[] | null
>(mocksData);
