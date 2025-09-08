import { globalStyles } from '@app/global-styles/global-styles';
import { AuthProvider } from '@app/providers/AuthProvider/AuthProvider';
import { AppRouter } from '@app/router';

import { MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import { Global } from '@mantine/styles';

export const App = () => {
  return (
    <MantineProvider>
      {/*<Global styles={globalStyles} />*/}
      {/*<Notifications position="top-right" />*/}
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </MantineProvider>
  );
};
