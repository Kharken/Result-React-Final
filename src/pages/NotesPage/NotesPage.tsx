import { AppShell, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { AppHeader } from '@ui/app-header/AppHeader';
import { NoteCard } from '@ui/note-card/NoteCard';

export const NotesPage = () => {
  const [opened, { toggle }] = useDisclosure();

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 300, breakpoint: 'sm', collapsed: { mobile: !opened } }}
      padding="md"
    >
      <AppHeader />
      <AppShell.Navbar
        px="md"
        py="md"
      >
        <NoteCard />
      </AppShell.Navbar>
      <AppShell.Main>
        <Title>This is the main section, your app content here.</Title>
        <Text>
          Layout used in most cases – Navbar and Header with fixed position
        </Text>
      </AppShell.Main>
    </AppShell>
  );
};
