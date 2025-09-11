import { useNoteContext } from '@hooks/useNoteContext';

import { NotesContext } from '@features/notes/NotesContext';
import { ChildrenProps } from '@shared/types/types';

export const NotesProvider = ({ children }: ChildrenProps) => {
  const { note } = useNoteContext();

  return <NotesContext.Provider value={note}>{children}</NotesContext.Provider>;
};
