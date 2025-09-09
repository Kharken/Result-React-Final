import { Image } from '@mantine/core';

export const HeaderLogo = () => {
  return (
    <Image
      src="/assets/header-logo.svg"
      alt=""
      w={75}
      h={23}
      style={{ display: 'block' }}
    />
  );
};
