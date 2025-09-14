import { useNoteContext } from '@hooks/useNoteContext';
import { NotesContext } from '@features/notes/NotesContext';
import { ChildrenProps } from '@shared/types/types';

export const NotesProvider = ({ children }: ChildrenProps) => {
  const context = useNoteContext();

  return (
    <NotesContext.Provider value={context}>{children}</NotesContext.Provider>
  );
};
