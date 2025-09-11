import { AppShell, Input, Space } from '@mantine/core';
import { AppHeader } from '@ui/app-header/AppHeader';
import { NoteCard } from '@ui/note-card/NoteCard';
import { WorkSpace } from '@ui/work-space/WorkSpace';
import { AppNavBar } from '@ui/app-navbar/AppNavBar';

export const NotesPage = () => {
  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 300, breakpoint: 'sm' }}
      padding="md"
    >
      <AppHeader />
      <AppNavBar />
      <AppShell.Main>
        <Input
          variant="unstyled"
          size="lg"
          placeholder="Add note's title"
          styles={{
            input: {
              fontWeight: '700',
              fontSize: '32px',
            },
          }}
        />
        <Space h="md" />
        <WorkSpace />
      </AppShell.Main>
    </AppShell>
  );
};
