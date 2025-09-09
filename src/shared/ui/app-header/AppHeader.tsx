import { AppShell, Button, Flex, Group } from '@mantine/core';
import { HeaderLogo } from '@ui/header-logo/HeaderLogo';

export const AppHeader = () => {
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
          <Button>Add note</Button>
          <Button>Logout</Button>
        </Group>
      </Flex>
    </AppShell.Header>
  );
};
