import { AppShell, Input, Space } from '@mantine/core';
import { AppHeader } from '@ui/app-header/AppHeader';
import { AppNavBar } from '@ui/app-navbar/AppNavBar';
import { WorkSpace } from '@ui/work-space/WorkSpace';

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
        <WorkSpace />
      </AppShell.Main>
    </AppShell>
  );
};
