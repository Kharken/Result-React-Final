import Markdown from 'react-markdown';

import { getFormattedDate } from '@utils/getFormattedDate';

import { Group, Paper, Text, Title } from '@mantine/core';
import { NotesData } from '@shared/types/types';

export const NoteCard = ({ updatedAt, title, textValue }: NotesData) => {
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
        <Markdown>{textValue}</Markdown>
        <Text>{date}</Text>
      </Group>
    </Paper>
  );
};
