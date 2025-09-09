import { AuthProvider } from '@app/providers/AuthProvider/AuthProvider';
import { AppRouter } from '@app/router';

import { MantineProvider } from '@mantine/core';

export const App = () => {
  return (
    <MantineProvider>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </MantineProvider>
  );
};
