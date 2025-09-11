import { useState } from 'react';

import { NotesData } from '@shared/types/types';

export const useNoteContext = () => {
  const [noteData, setNoteData] = useState<NotesData[]>([]);

  const [activeNote, setActiveNote] = useState<NotesData | null>(null);

  const addNote = (noteData: NotesData) => {
    setNoteData((prevNotes) => [noteData, ...prevNotes]);
  };

  const selectNote = (id: string) => {
    if (noteData) {
      setActiveNote(noteData.find((note) => note.id === id) ?? null);
    }
  };

  return { noteData, activeNote, addNote, selectNote };
};
