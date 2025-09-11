import { AuthProvider } from '@app/providers/AuthProvider/AuthProvider';
import { NotesProvider } from '@app/providers/NotesProvider/NotesProvider';
import { AppRouter } from '@app/router';

import { MantineProvider } from '@mantine/core';

export const App = () => {
  return (
    <MantineProvider>
      <AuthProvider>
        <NotesProvider>
          <AppRouter />
        </NotesProvider>
      </AuthProvider>
    </MantineProvider>
  );
};
