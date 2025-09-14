import { ChangeEvent, useState } from 'react';
import { newNoteInitialValue } from '@shared/const/initialValue';
import { AddNote, NotesData } from '@shared/types/types';

export const useNoteContext = () => {
  const [noteData, setNoteData] = useState<NotesData[]>([]);
  const [newNoteValue, setNewNoteValue] =
    useState<NotesData>(newNoteInitialValue);

  const [activeNote, setActiveNote] = useState<NotesData | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const addNote: AddNote = (note: NotesData | null) => {
    note && setNoteData((prevNotes) => [note, ...prevNotes]);
  };

  const selectNote = (id: string) => {
    setActiveNote(noteData.find((note) => note.id === id) ?? null);
    setIsEditing(false);
  };

  const updateNote = (id: string, content: Partial<NotesData>) => {
    setNoteData((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, ...content, updatedAt: new Date() } : note,
      ),
    );
    if (activeNote?.id === id) {
      setActiveNote((prev) => (prev ? { ...prev, ...content } : prev));
    }
  };

  const deleteNote = (id: string) => {
    setNoteData((prev) => prev.filter((note) => note.id !== id));
    setActiveNote(null);
    setIsEditing(false);
  };

  const clearNote = () => {
    setNewNoteValue(newNoteInitialValue);
  };

  const handleTitleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (activeNote) {
      updateNote(activeNote.id, { title: event.target.value });
    }
  };

  const handleTextValueChange = (val?: string) => {
    if (activeNote && val !== undefined) {
      updateNote(activeNote.id, { textValue: val });
    }
  };

  const handleEditClick = () => {
    setIsEditing((prev) => !prev);
  };

  return {
    noteData,
    activeNote,
    isEditing,
    addNote,
    selectNote,
    handleTitleChange,
    handleTextValueChange,
    handleEditClick,
    newNoteValue,
    clearNote,
    updateNote,
    deleteNote,
  };
};
