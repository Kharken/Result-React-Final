import { addNewNote } from '@utils/addNewNote';

import { useNote } from '@features/notes/useNote';
import { AppShell, Button, Flex, Group } from '@mantine/core';
import { HeaderLogo } from '@ui/header-logo/HeaderLogo';

export const AppHeader = () => {
  const { addNote, newNoteValue } = useNote();
  const newNote = addNewNote(newNoteValue);

  // console.log('newNoteValue', newNoteValue);
  // console.log('newNote', newNote);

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
              addNote(newNote);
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
