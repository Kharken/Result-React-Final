import { useNote } from '@features/notes/useNote';
import { Input, Space, Text } from '@mantine/core';
import MDEditor from '@uiw/react-md-editor';

export const WorkSpace = () => {
  const {
    handleTitleChange,
    newNoteValue,
    handleTextValueChange,
    isEditing,
    activeNote,
  } = useNote();

  console.log(isEditing);

  return isEditing ? (
    <div>
      <Input
        value={newNoteValue?.title}
        variant="unstyled"
        size="lg"
        placeholder="Add note's title"
        styles={{
          input: {
            fontWeight: '700',
            fontSize: '32px',
          },
        }}
        onChange={handleTitleChange}
      />
      <Space h="md" />
      <MDEditor
        value={newNoteValue?.textValue}
        onChange={handleTextValueChange}
      />
    </div>
  ) : (
    <div>
      <Text>{activeNote?.title}</Text>
      <Text>{activeNote?.textValue}</Text>
    </div>
  );
};
