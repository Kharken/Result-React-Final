import { useState } from 'react';
import { useNote } from '@features/notes/useNote';
import { Button, Input, Space, Text, Modal } from '@mantine/core';
import MDEditor from '@uiw/react-md-editor';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export const WorkSpace = () => {
  const {
    activeNote,
    isEditing,
    handleTitleChange,
    handleTextValueChange,
    handleEditClick,
    deleteNote,
  } = useNote();

  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);

  if (!activeNote) {
    return <Text>Выберите заметку</Text>;
  }

  if (isEditing) {
    return (
      <div>
        <Input
          value={activeNote.title}
          variant="unstyled"
          size="lg"
          placeholder="Add note's title"
          styles={{ input: { fontWeight: 700, fontSize: '32px' } }}
          onChange={handleTitleChange}
        />
        <Space h="md" />
        <MDEditor
          value={activeNote.textValue}
          onChange={handleTextValueChange}
        />
        <Space h="md" />
        <Button onClick={handleEditClick}>Готово</Button>
      </div>
    );
  }

  return (
    <>
      <Button onClick={handleEditClick}>Редактировать</Button>
      <Button
        color="red"
        onClick={() => setDeleteConfirmOpen(true)}
      >
        Удалить
      </Button>

      <Text
        fw={700}
        fz={32}
        mt="md"
      >
        {activeNote.title}
      </Text>

      <Markdown remarkPlugins={[remarkGfm]}>{activeNote.textValue}</Markdown>

      <Modal
        opened={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
        title="Удалить заметку?"
      >
        <Text>Вы уверены, что хотите удалить заметку?</Text>
        <Space h="md" />
        <Button
          color="red"
          onClick={() => {
            deleteNote(activeNote.id);
            setDeleteConfirmOpen(false);
          }}
        >
          Да, удалить
        </Button>
      </Modal>
    </>
  );
};
