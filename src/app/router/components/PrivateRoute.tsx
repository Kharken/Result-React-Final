import { Navigate } from 'react-router-dom';

import { routerConfig } from '@app/router/routeConfig';

import { useAuth } from '@features/auth/useAuth';
import { ChildrenProps } from '@shared/types/types';

export const PrivateRoute = ({ children }: ChildrenProps) => {
  const auth = useAuth();

  if (auth && auth.user === null) {
    return <Navigate to={routerConfig.login} />;
  }

  return children;
};
