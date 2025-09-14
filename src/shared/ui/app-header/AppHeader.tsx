import { addNewNote } from '@utils/addNewNote';

import { useNote } from '@features/notes/useNote';
import { AppShell, Button, Flex, Group } from '@mantine/core';
import { HeaderLogo } from '@ui/header-logo/HeaderLogo';

export const AppHeader = () => {
  const { addNote, newNoteValue, clearNote, selectNote } = useNote();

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
              const newNote = addNewNote(newNoteValue);
              if (newNote) {
                addNote(newNote);
                selectNote(newNote.id);
                clearNote();
              }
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
