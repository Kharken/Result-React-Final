import { useState } from 'react';

import { mocksData } from '@shared/mocks/mocks';
import { NotesData } from '@shared/types/types';

export const useNoteContext = () => {
  const [note, setNote] = useState<NotesData[]>(mocksData);
  const [activeNote, setActiveNote] = useState<NotesData | null>(null);
  const addNote = (note: NotesData) => {
    setNote((prevNotes) => [...prevNotes, note]);
  };

  const selectNote = (id: string) => {
    const selectedNote = note.find((note) => note.id === id) ?? null;

    if (note) {
      setActiveNote(selectedNote);
    }
  };

  return { note, activeNote, addNote, selectNote };
};
