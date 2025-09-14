import Markdown from 'react-markdown';
import { getFormattedDate } from '@utils/getFormattedDate';
import { useNote } from '@features/notes/useNote';
import { Group, Paper, Text, Title } from '@mantine/core';
import { NotesData } from '@shared/types/types';
import remarkGfm from 'remark-gfm';

export const NoteCard = ({ updatedAt, title, textValue, id }: NotesData) => {
  const date = getFormattedDate(updatedAt);
  const { selectNote } = useNote();

  return (
    <Paper
      withBorder
      px="md"
      py="sm"
      shadow="sm"
      radius="md"
      mb="sm"
      style={{ cursor: 'pointer', maxHeight: 80, overflow: 'hidden' }}
      onClick={() => selectNote(id)}
    >
      <Title order={4}>{title}</Title>
      <Group>
        <Markdown remarkPlugins={[remarkGfm]}>{textValue}</Markdown>
        <Text
          size="xs"
          c="dimmed"
        >
          {date}
        </Text>
      </Group>
    </Paper>
  );
};
