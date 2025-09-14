import { useNote } from '@features/notes/useNote';
import { AppShell, Input, Space } from '@mantine/core';
import { IconListSearch } from '@tabler/icons-react';
import { NoteCard } from '@ui/note-card/NoteCard';

export const AppNavBar = () => {
  const { noteData } = useNote();

  return (
    <AppShell.Navbar
      px="md"
      py="md"
    >
      <Input
        placeholder="Search"
        size="sm"
        variant="unstyled"
        rightSection={<IconListSearch size={24} />}
      />
      <Space h="md" />
      {noteData.map((note) => (
        <NoteCard
          key={note.id}
          {...note}
        />
      ))}
    </AppShell.Navbar>
  );
};
