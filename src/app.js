import { notifications } from '@mantine/notifications';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js', { type: 'module' })
      .then(() => {
        notifications.show({
          title: 'Успех',
          message: 'Service worker зарегистрирован!',
          color: 'teal',
        });
      })
      .catch((err) => {
        notifications.show({
          title: 'Ошибка',
          message: `Не удалось зарегистрировать SW: ${err.message}`,
          color: 'red',
        });
      });
  });
}
