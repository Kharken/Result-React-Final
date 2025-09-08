import { MantineProvider } from '@mantine/core';
import { AppRouter } from '@app/router';
import { AuthProvider } from '@app/providers/AuthProvider/AuthProvider';

export const App = () => {
  return (
    <MantineProvider>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </MantineProvider>
  );
};
