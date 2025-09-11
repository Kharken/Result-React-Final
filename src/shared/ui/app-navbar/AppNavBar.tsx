import { useNote } from '@features/notes/useNote';
import { AppShell } from '@mantine/core';
import { NoteCard } from '@ui/note-card/NoteCard';

export const AppNavBar = () => {
  const note = useNote();

  return (
    <AppShell.Navbar
      px="md"
      py="md"
    >
      {note &&
        note.map((note) => (
          <NoteCard
            key={note.id}
            {...note}
          />
        ))}
    </AppShell.Navbar>
  );
};
