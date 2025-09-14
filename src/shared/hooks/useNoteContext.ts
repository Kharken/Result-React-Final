import { ChangeEvent, useEffect, useState } from 'react';

import { db } from '@app/db/db';

import { newNoteInitialValue } from '@shared/const/initialValue';
import { AddNote, NotesData } from '@shared/types/types';

export const useNoteContext = () => {
  const [noteData, setNoteData] = useState<NotesData[]>([]);
  const [newNoteValue, setNewNoteValue] =
    useState<NotesData>(newNoteInitialValue);
  const [activeNote, setActiveNote] = useState<NotesData | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  // Загружаем заметки из IndexedDB при старте
  useEffect(() => {
    (async () => {
      const notes = await db.notes.toArray();
      setNoteData(
        notes.sort(
          (a, b) =>
            (b.updatedAt?.getTime() || 0) - (a.updatedAt?.getTime() || 0),
        ),
      );
    })();
  }, []);

  const addNote: AddNote = async (note: NotesData | null) => {
    if (!note) return;
    await db.notes.add(note);
    setNoteData((prev) => [note, ...prev]);
  };

  const selectNote = (id: string) => {
    setActiveNote(noteData.find((note) => note.id === id) ?? null);
    setIsEditing(false);
  };

  const updateNote = async (id: string, content: Partial<NotesData>) => {
    const updated = { ...content, updatedAt: new Date() };
    await db.notes.update(id, updated);
    setNoteData((prev) =>
      prev.map((note) => (note.id === id ? { ...note, ...updated } : note)),
    );
    if (activeNote?.id === id) {
      setActiveNote((prev) => (prev ? { ...prev, ...updated } : prev));
    }
  };

  const deleteNote = async (id: string) => {
    await db.notes.delete(id);
    setNoteData((prev) => prev.filter((note) => note.id !== id));
    setActiveNote(null);
    setIsEditing(false);
  };

  const clearNote = () => setNewNoteValue(newNoteInitialValue);

  const handleTitleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (activeNote)
      void updateNote(activeNote.id, { title: event.target.value });
  };

  const handleTextValueChange = (val?: string) => {
    if (activeNote && val !== undefined)
      void updateNote(activeNote.id, { textValue: val });
  };

  const handleEditClick = () => setIsEditing((prev) => !prev);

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
