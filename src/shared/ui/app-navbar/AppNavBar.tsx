import { AppShell } from '@mantine/core';
import { NoteCard } from '@ui/note-card/NoteCard';
import { useNoteContext } from '@hooks/useNoteContext';
import { useNote } from '@features/notes/useNote';

export const AppNavBar = () => {
  const { noteData } = useNote();

  return (
    <AppShell.Navbar
      px="md"
      py="md"
    >
      {noteData &&
        noteData.map((note) => (
          <NoteCard
            key={note.id}
            {...note}
          />
        ))}
    </AppShell.Navbar>
  );
};
