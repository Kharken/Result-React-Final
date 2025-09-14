import Markdown from 'react-markdown';

import { getFormattedDate } from '@utils/getFormattedDate';

import { useNote } from '@features/notes/useNote';
import { Group, Paper, Text, Title } from '@mantine/core';
import { NotesData } from '@shared/types/types';

export const NoteCard = ({ updatedAt, title, textValue, id }: NotesData) => {
  const date = getFormattedDate(updatedAt);
  const { selectNote, handleEditClick } = useNote();

  return (
    <Paper
      withBorder={true}
      px="md"
      py="sm"
      shadow="sm"
      radius="md"
      mb="sm"
      onClick={() => {
        selectNote(id);
      }}
    >
      <Title>{title}</Title>
      <Group>
        <Markdown>{`${textValue.slice(0, 10)}...`}</Markdown>
        <Text>{date}</Text>
      </Group>
    </Paper>
  );
};
