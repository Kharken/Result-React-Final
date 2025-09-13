import { useNote } from '@features/notes/useNote';
import { Input, Space, Textarea } from '@mantine/core';
import { dataAttrsConfig } from '@shared/const/dataAttrsConfig';

export const WorkSpace = () => {
  const { handleValueChange, newNoteValue } = useNote();

  return (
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
        onChange={handleValueChange}
        data-element-type={dataAttrsConfig.titleDataSet}
      />
      <Space h="md" />
      <Textarea
        value={newNoteValue?.textValue}
        autosize
        placeholder="Add your note"
        size="lg"
        variant="unstyled"
        styles={{
          input: {
            fontSize: '24px',
          },
        }}
        onChange={handleValueChange}
        data-element-type={dataAttrsConfig.contentDataSet}
      />
    </div>
  );
};
