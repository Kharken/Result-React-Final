import { useNoteContext } from '@hooks/useNoteContext';

import { NotesContext } from '@features/notes/NotesContext';
import { ChildrenProps } from '@shared/types/types';

export const NotesProvider = ({ children }: ChildrenProps) => {
  const {
    noteData,
    activeNote,
    isEditing,
    addNote,
    selectNote,
    handleTitleChange,
    handleTextValueChange,
    handleEditClick,
    newNoteValue,
    updateNote,
    deleteNote,
    clearNote,
  } = useNoteContext();

  return (
    <NotesContext.Provider
      value={{
        noteData,
        activeNote,
        isEditing,
        addNote,
        selectNote,
        handleTitleChange,
        handleTextValueChange,
        handleEditClick,
        newNoteValue,
        updateNote,
        deleteNote,
        clearNote,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
};
