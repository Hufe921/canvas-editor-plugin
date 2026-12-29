import { II18nLang } from '../interface'

export const ru: II18nLang = {
  contextmenu: {
    global: {
      cut: 'Вырезать',
      copy: 'Копировать',
      paste: 'Вставить',
      selectAll: 'Выделить всё',
      print: 'Печать'
    },
    control: { delete: 'Удалить элемент управления' },
    hyperlink: {
      delete: 'Удалить ссылку',
      cancel: 'Отменить ссылку',
      edit: 'Изменить ссылку'
    },
    image: {
      change: 'Изменить изображение',
      saveAs: 'Сохранить как изображение',
      textWrap: 'Обтекание текстом',
      textWrapType: {
        embed: 'В тексте',
        upDown: 'Сверху и снизу',
        surround: 'Вокруг',
        floatTop: 'Перед текстом',
        floatBottom: 'За текстом'
      }
    },
    table: {
      insertRowCol: 'Вставить строку или столбец',
      insertTopRow: 'Вставить строку выше',
      insertBottomRow: 'Вставить строку ниже',
      insertLeftCol: 'Вставить столбец слева',
      insertRightCol: 'Вставить столбец справа',
      deleteRowCol: 'Удалить строку или столбец',
      deleteRow: 'Удалить строку',
      deleteCol: 'Удалить столбец',
      deleteTable: 'Удалить всю таблицу',
      mergeCell: 'Объединить ячейки',
      mergeCancelCell: 'Разделить ячейки',
      autoFitToContent: 'Автоподбор по содержимому',
      autoFitToPage: 'Автоподбор по ширине окна',
      verticalAlign: 'Выравнивание по вертикали',
      verticalAlignTop: 'По верхнему краю',
      verticalAlignMiddle: 'По центру',
      verticalAlignBottom: 'По нижнему краю',
      border: 'Границы таблицы',
      borderAll: 'Все границы',
      borderEmpty: 'Нет границ',
      borderDash: 'Пунктирные границы',
      borderExternal: 'Внешние границы',
      borderInternal: 'Внутренние границы',
      borderTd: 'Границы ячейки',
      borderTdTop: 'Верхняя граница',
      borderTdRight: 'Правая граница',
      borderTdBottom: 'Нижняя граница',
      borderTdLeft: 'Левая граница',
      borderTdForward: 'Диагональ вниз',
      borderTdBack: 'Диагональ вверх'
    }
  },
  datePicker: {
    now: 'Сейчас',
    confirm: 'Подтвердить',
    return: 'Вернуться к дате',
    timeSelect: 'Выбор времени',
    weeks: {
      sun: 'Вс',
      mon: 'Пн',
      tue: 'Вт',
      wed: 'Ср',
      thu: 'Чт',
      fri: 'Пт',
      sat: 'Сб'
    },
    year: 'год',
    month: 'месяц',
    months: {
      jan: 'Янв',
      feb: 'Фев',
      mar: 'Мар',
      apr: 'Апр',
      may: 'Май',
      jun: 'Июн',
      jul: 'Июл',
      aug: 'Авг',
      sep: 'Сен',
      oct: 'Окт',
      nov: 'Ноя',
      dec: 'Дек'
    },
    hour: 'Час',
    minute: 'Минута',
    second: 'Секунда'
  },
  frame: { header: 'Верхний колонтитул', footer: 'Нижний колонтитул' },
  pageBreak: { displayName: 'Разрыв страницы' },
  zone: {
    headerTip: 'Дважды щёлкните, чтобы изменить верхний колонтитул',
    footerTip: 'Дважды щёлкните, чтобы изменить нижний колонтитул'
  },
  accessibility: { selected: 'Выбрано: ', input: 'Ввод: ' },
  trace: {
    insert: 'Вставленное содержимое',
    delete: 'Удалённое содержимое',
    author: 'Автор',
    time: 'Время',
    unknownAuthor: 'Неизвестный автор'
  },
  validate: {
    required: 'Это поле обязательно для заполнения',
    minLength: 'Минимальная длина: {min}',
    maxLength: 'Максимальная длина: {max}',
    pattern: 'Недопустимый формат',
    invalidNumber: 'Введите допустимое число',
    min: 'Минимальное значение: {min}',
    max: 'Максимальное значение: {max}',
    integer: 'Значение должно быть целым числом',
    precision: 'Не более {precision} знаков после запятой',
    minDate: 'Дата не может быть раньше {date}',
    maxDate: 'Дата не может быть позже {date}',
    minChecked: 'Выберите не менее {count} элементов',
    maxChecked: 'Выберите не более {count} элементов'
  }
}
