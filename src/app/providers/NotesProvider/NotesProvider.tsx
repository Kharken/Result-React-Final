import { useNoteContext } from '@hooks/useNoteContext';

import { NotesContext } from '@features/notes/NotesContext';
import { ChildrenProps } from '@shared/types/types';

export const NotesProvider = ({ children }: ChildrenProps) => {
  const { noteData, activeNote, addNote, selectNote } = useNoteContext();

  return (
    <NotesContext.Provider
      value={{ noteData, activeNote, addNote, selectNote }}
    >
      {children}
    </NotesContext.Provider>
  );
};
