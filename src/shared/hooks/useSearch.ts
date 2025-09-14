import { ChangeEvent, useState } from 'react';

import { NotesData } from '@shared/types/types';

export const useSearch = (data: NotesData[]) => {
  const [searchValue, setSearchValue] = useState('');
  const handleSearchValueChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchValue(event.target.value);
  };

  const result = data.filter((item) =>
    item.textValue
      .trim()
      .toLowerCase()
      .includes(searchValue.trim().toLowerCase()),
  );

  return { result, searchValue, handleSearchValueChange };
};
