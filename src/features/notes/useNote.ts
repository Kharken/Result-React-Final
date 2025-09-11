import { useContext } from 'react';

import { NotesContext } from '@features/notes/NotesContext';

export const useNote = () => {
  return useContext(NotesContext);
};
