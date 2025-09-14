import { ChangeEvent, useState } from 'react';

import { useNote } from '@features/notes/useNote';
import { AppShell, Input, Space } from '@mantine/core';
import { IconListSearch } from '@tabler/icons-react';
import { NoteCard } from '@ui/note-card/NoteCard';
import { useSearch } from '@hooks/useSearch';

export const AppNavBar = () => {
  const { noteData } = useNote();
  const {
    result: searchData,
    searchValue,
    handleSearchValueChange,
  } = useSearch(noteData);

  return (
    <AppShell.Navbar
      px="md"
      py="md"
    >
      <Input
        value={searchValue}
        onChange={handleSearchValueChange}
        placeholder="Search"
        size="sm"
        variant="unstyled"
        rightSection={<IconListSearch size={24} />}
      />
      <Space h="md" />
      {searchData &&
        searchData.map((note) => (
          <NoteCard
            key={note.id}
            {...note}
          />
        ))}
    </AppShell.Navbar>
  );
};
