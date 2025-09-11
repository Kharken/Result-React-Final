import { Textarea } from '@mantine/core';

export const WorkSpace = () => {
  return (
    <div>
      <Textarea
        autosize
        placeholder="Add your note"
        size="lg"
        variant="unstyled"
        styles={{
          input: {
            fontSize: '24px',
          },
        }}
      />
    </div>
  );
};
