import { ErrorBoundary } from '@app/error-boundary';

import { LoginForm } from '@entities/login-form';

export const LoginPage = () => {
  return (
    <ErrorBoundary>
      <LoginForm />
    </ErrorBoundary>
  );
};
