import { II18nLang } from '../interface'

export const uk: II18nLang = {
  contextmenu: {
    global: {
      cut: 'Вирізати',
      copy: 'Копіювати',
      paste: 'Вставити',
      selectAll: 'Вибрати все',
      print: 'Друк'
    },
    control: { delete: 'Видалити елемент керування' },
    hyperlink: {
      delete: 'Видалити гіперпосилання',
      cancel: 'Скасувати гіперпосилання',
      edit: 'Редагувати гіперпосилання'
    },
    image: {
      change: 'Змінити зображення',
      saveAs: 'Зберегти як зображення',
      textWrap: 'Обтікання текстом',
      textWrapType: {
        embed: 'У рядку',
        upDown: 'Зверху та знизу',
        surround: 'Навколо',
        floatTop: 'Перед текстом',
        floatBottom: 'За текстом'
      }
    },
    table: {
      insertRowCol: 'Вставити рядок/стовпець',
      insertTopRow: 'Вставити 1 рядок вище',
      insertBottomRow: 'Вставити 1 рядок нижче',
      insertLeftCol: 'Вставити 1 стовпець ліворуч',
      insertRightCol: 'Вставити 1 стовпець праворуч',
      deleteRowCol: 'Видалити рядок/стовпець',
      deleteRow: 'Видалити 1 рядок',
      deleteCol: 'Видалити 1 стовпець',
      deleteTable: 'Видалити всю таблицю',
      mergeCell: 'Об’єднати клітинки',
      mergeCancelCell: 'Скасувати об’єднання клітинок',
      autoFitToContent: 'Автоматично підлаштувати під вміст',
      autoFitToPage: 'Автоматично підлаштувати під вікно',
      verticalAlign: 'Вирівнювання по вертикалі',
      verticalAlignTop: 'Вирівняти по верхньому краю',
      verticalAlignMiddle: 'Вирівняти по центру',
      verticalAlignBottom: 'Вирівняти по нижньому краю',
      border: 'Межі таблиці',
      borderAll: 'Усі межі',
      borderEmpty: 'Без меж',
      borderDash: 'Пунктирні межі',
      borderExternal: 'Зовнішні межі',
      borderInternal: 'Внутрішні межі',
      borderTd: 'Межі клітинки',
      borderTdTop: 'Верхня межа',
      borderTdRight: 'Права межа',
      borderTdBottom: 'Нижня межа',
      borderTdLeft: 'Ліва межа',
      borderTdForward: 'Діагональ униз',
      borderTdBack: 'Діагональ угору'
    }
  },
  datePicker: {
    now: 'Зараз',
    confirm: 'Підтвердити',
    return: 'Повернутися до дати',
    timeSelect: 'Вибрати час',
    weeks: {
      sun: 'нд',
      mon: 'пн',
      tue: 'вт',
      wed: 'ср',
      thu: 'чт',
      fri: 'пт',
      sat: 'сб'
    },
    year: 'Рік',
    month: 'Місяць',
    months: {
      jan: 'Січень',
      feb: 'Лютий',
      mar: 'Березень',
      apr: 'Квітень',
      may: 'Травень',
      jun: 'Червень',
      jul: 'Липень',
      aug: 'Серпень',
      sep: 'Вересень',
      oct: 'Жовтень',
      nov: 'Листопад',
      dec: 'Грудень'
    },
    hour: 'Година',
    minute: 'Хвилина',
    second: 'Секунда'
  },
  frame: { header: 'Верхній колонтитул', footer: 'Нижній колонтитул' },
  pageBreak: { displayName: 'Розрив сторінки' },
  zone: {
    headerTip: 'Двічі клацніть, щоб редагувати верхній колонтитул',
    footerTip: 'Двічі клацніть, щоб редагувати нижній колонтитул'
  },
  accessibility: { selected: 'Вибрано: ', input: 'Введення: ' },
  trace: {
    insert: 'Вставлений вміст',
    delete: 'Видалений вміст',
    author: 'Автор',
    time: 'Дата й час',
    unknownAuthor: 'Невідомий автор'
  },
  validate: {
    required: 'Це поле є обов’язковим',
    minLength: 'Мінімальна довжина: {min}',
    maxLength: 'Максимальна довжина: {max}',
    pattern: 'Неправильний формат',
    invalidNumber: 'Введіть дійсне число',
    min: 'Мінімальне значення: {min}',
    max: 'Максимальне значення: {max}',
    integer: 'Введіть ціле число',
    precision: 'Дозволено не більше {precision} знаків після коми',
    minDate: 'Дата не може бути раніше {date}',
    maxDate: 'Дата не може бути пізніше {date}',
    minChecked: 'Виберіть щонайменше {count} елементів',
    maxChecked: 'Виберіть не більше {count} елементів'
  }
}
