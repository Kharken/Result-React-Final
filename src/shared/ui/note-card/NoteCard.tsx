import { Group, Paper, Text, Title } from '@mantine/core';

export const NoteCard = () => {
  return (
    <Paper
      withBorder={true}
      px="md"
      py="sm"
    >
      <Title>Title</Title>
      <Group>
        <Text>Additional text</Text>
        <Text>Date</Text>
      </Group>
    </Paper>
  );
};
