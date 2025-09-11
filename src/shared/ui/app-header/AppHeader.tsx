import { AppShell, Button, Flex, Group } from '@mantine/core';
import { HeaderLogo } from '@ui/header-logo/HeaderLogo';
import { useNoteContext } from '@hooks/useNoteContext';
import { NotesData } from '@shared/types/types';
import { useNote } from '@features/notes/useNote';

export const AppHeader = () => {
  const { noteData, addNote } = useNote();
  const emptyNote: NotesData = {
    id: '3',
    title: 'New Note',
    textValue: '',
    updatedAt: new Date(),
  };

  return (
    <AppShell.Header
      py="md"
      px="xl"
    >
      <Flex
        direction="row"
        justify="space-between"
        align="center"
        h="100%"
      >
        <HeaderLogo />
        <Group>
          <Button
            onClick={() => {
              addNote(emptyNote);
            }}
          >
            Add note
          </Button>
          <Button>Logout</Button>
        </Group>
      </Flex>
    </AppShell.Header>
  );
};
