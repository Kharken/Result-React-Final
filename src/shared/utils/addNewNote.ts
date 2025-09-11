import { NotesData } from '@shared/types/types';

export const addNewNote = (newNoteValue: NotesData | null) => {
  const newId: string = crypto.randomUUID();

  let newNote: NotesData | null = null;

  if (newNoteValue) {
    newNote = {
      ...newNoteValue,
      id: newId,
      updatedAt: new Date(),
    };
  }

  return newNote;
};
