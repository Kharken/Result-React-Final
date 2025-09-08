import { useSetContext } from '@hooks/useSetContext';

import { AuthContext } from '@features/auth/AuthContext';
import { ChildrenProps } from '@shared/types/types';
export const AuthProvider = ({ children }: ChildrenProps) => {
  const { value } = useSetContext();

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
