import { Group, Paper, Text, Title } from '@mantine/core';
import { NotesData } from '@shared/types/types';
import { getFormattedDate } from '@utils/getFormattedDate';

export const NoteCard = ({ updatedAt, title, textValue }: NotesData) => {
  console.log(title);
  const date = getFormattedDate(updatedAt);

  return (
    <Paper
      withBorder={true}
      px="md"
      py="sm"
      shadow="sm"
      radius="md"
      mb="sm"
    >
      <Title>{title}</Title>
      <Group>
        <Text>{textValue}</Text>
        <Text>{date}</Text>
      </Group>
    </Paper>
  );
};
