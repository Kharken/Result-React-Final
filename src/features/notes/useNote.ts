import { useContext } from 'react';

import { NotesContext } from '@features/notes/NotesContext';

export const useNote = () => {
  const ctx = useContext(NotesContext);
  if (!ctx) throw new Error('useNote must be used within NotesProvider');
  return ctx;
};
