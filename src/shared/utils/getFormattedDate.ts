import dayjs from 'dayjs';

import 'dayjs/locale/ru';

dayjs.locale('ru');

export const getFormattedDate = (date: Date) => {
  return dayjs(date).format('D MMM YYYY, HH:mm');
};
