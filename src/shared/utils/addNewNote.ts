import { NotesData } from '@shared/types/types';

export const addNewNote = (newNoteValue: NotesData | null) => {
  if (!newNoteValue) return null;

  return {
    ...newNoteValue,
    id: crypto.randomUUID(),
    updatedAt: new Date(),
  };
};
