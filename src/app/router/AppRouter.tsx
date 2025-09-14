import { lazy } from 'react';

import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { SuspenseProvider } from '@app/providers';
import { PrivateRoute } from '@app/router/components/PrivateRoute';
import { routerConfig } from '@app/router/routeConfig';

import { Loader } from '@mantine/core';

const Login = lazy(() =>
  import('@pages/LoginPage/LoginPage').then((module) => ({
    default: module.LoginPage,
  })),
);

const Notes = lazy(() =>
  import('@pages/NotesPage/NotesPage').then((module) => ({
    default: module.NotesPage,
  })),
);

const NotFound = lazy(() =>
  import('@pages/NotFoundPage/NotFoundPage').then((module) => ({
    default: module.NotFoundPage,
  })),
);
// TODO - продолжить
export const AppRouter = () => {
  return (
    <BrowserRouter>
      <SuspenseProvider
        fallback={
          <Loader
            size="xl"
            style={{
              position: 'fixed',
              top: '50%',
              left: '50%',
            }}
          />
        }
      >
        <Routes>
          <Route
            path={routerConfig.index}
            element={<Notes />}
          />
          <Route
            path={routerConfig.notFound}
            element={<NotFound />}
          />
          <Route
            path={routerConfig.login}
            element={<Login />}
          />
        </Routes>
      </SuspenseProvider>
    </BrowserRouter>
  );
};
