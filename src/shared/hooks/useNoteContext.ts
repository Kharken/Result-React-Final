import { ChangeEvent, useState } from 'react';

import { dataAttrsConfig } from '@shared/const/dataAttrsConfig';
import { newNoteInitialValue } from '@shared/const/initialValue';
import { AddNote, NotesData } from '@shared/types/types';
import { addNewNote } from '@utils/addNewNote';

export const useNoteContext = () => {
  const [noteData, setNoteData] = useState<NotesData[]>([]);

  const [newNoteValue, setNewNoteValue] =
    useState<NotesData>(newNoteInitialValue);

  const [activeNote, setActiveNote] = useState<NotesData | null>(null);

  const addNote: AddNote = (noteData: NotesData | null) => {
    noteData && setNoteData((prevNotes) => [noteData, ...prevNotes]);
  };

  const selectNote = (id: string) => {
    if (noteData) {
      setActiveNote(noteData.find((note) => note.id === id) ?? null);
    }
  };

  const clearNote = () => {
    setNewNoteValue(newNoteInitialValue);
  };

  const handleValueChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    switch (event.target.dataset.elementType) {
      case dataAttrsConfig.titleDataSet:
        setNewNoteValue((prevState) => ({
          ...prevState,
          title: event.target.value,
        }));
        console.log(event.target.dataset.elementType);
        break;
      case dataAttrsConfig.contentDataSet:
        setNewNoteValue((prevState) => ({
          ...prevState,
          textValue: event.target.value,
        }));
        console.log(event.target.dataset.elementType);
        break;
      default:
        return;
    }
  };

  return {
    noteData,
    activeNote,
    addNote,
    selectNote,
    handleValueChange,
    newNoteValue,
    clearNote,
  };
};
