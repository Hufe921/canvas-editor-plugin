import { II18nLang } from '../interface'

export const pl: II18nLang = {
  contextmenu: {
    global: {
      cut: 'Wytnij',
      copy: 'Kopiuj',
      paste: 'Wklej',
      selectAll: 'Zaznacz wszystko',
      print: 'Drukuj'
    },
    control: { delete: 'Usuń kontrolkę' },
    hyperlink: {
      delete: 'Usuń hiperłącze',
      cancel: 'Anuluj hiperłącze',
      edit: 'Edytuj hiperłącze'
    },
    image: {
      change: 'Zmień obraz',
      saveAs: 'Zapisz jako obraz',
      textWrap: 'Opływanie tekstem',
      textWrapType: {
        embed: 'W wierszu',
        upDown: 'Góra i dół',
        surround: 'Otaczanie',
        floatTop: 'Przed tekstem',
        floatBottom: 'Za tekstem'
      }
    },
    table: {
      insertRowCol: 'Wstaw wiersz/kolumnę',
      insertTopRow: 'Wstaw 1 wiersz powyżej',
      insertBottomRow: 'Wstaw 1 wiersz poniżej',
      insertLeftCol: 'Wstaw 1 kolumnę z lewej',
      insertRightCol: 'Wstaw 1 kolumnę z prawej',
      deleteRowCol: 'Usuń wiersz/kolumnę',
      deleteRow: 'Usuń 1 wiersz',
      deleteCol: 'Usuń 1 kolumnę',
      deleteTable: 'Usuń całą tabelę',
      mergeCell: 'Scal komórki',
      mergeCancelCell: 'Anuluj scalanie komórek',
      autoFitToContent: 'Automatycznie dopasuj do zawartości',
      autoFitToPage: 'Automatycznie dopasuj do okna',
      verticalAlign: 'Wyrównanie w pionie',
      verticalAlignTop: 'Wyrównaj do góry',
      verticalAlignMiddle: 'Wyśrodkuj w pionie',
      verticalAlignBottom: 'Wyrównaj do dołu',
      border: 'Obramowanie tabeli',
      borderAll: 'Wszystkie obramowania',
      borderEmpty: 'Brak obramowania',
      borderDash: 'Obramowanie przerywane',
      borderExternal: 'Obramowanie zewnętrzne',
      borderInternal: 'Obramowanie wewnętrzne',
      borderTd: 'Obramowanie komórki',
      borderTdTop: 'Górne obramowanie',
      borderTdRight: 'Prawe obramowanie',
      borderTdBottom: 'Dolne obramowanie',
      borderTdLeft: 'Lewe obramowanie',
      borderTdForward: 'Przekątna w dół',
      borderTdBack: 'Przekątna w górę'
    }
  },
  datePicker: {
    now: 'Teraz',
    confirm: 'Potwierdź',
    return: 'Wróć do daty',
    timeSelect: 'Wybierz godzinę',
    weeks: {
      sun: 'niedz.',
      mon: 'pon.',
      tue: 'wt.',
      wed: 'śr.',
      thu: 'czw.',
      fri: 'pt.',
      sat: 'sob.'
    },
    year: 'Rok',
    month: 'Miesiąc',
    months: {
      jan: 'Styczeń',
      feb: 'Luty',
      mar: 'Marzec',
      apr: 'Kwiecień',
      may: 'Maj',
      jun: 'Czerwiec',
      jul: 'Lipiec',
      aug: 'Sierpień',
      sep: 'Wrzesień',
      oct: 'Październik',
      nov: 'Listopad',
      dec: 'Grudzień'
    },
    hour: 'Godzina',
    minute: 'Minuta',
    second: 'Sekunda'
  },
  frame: { header: 'Nagłówek', footer: 'Stopka' },
  pageBreak: { displayName: 'Podział strony' },
  zone: {
    headerTip: 'Kliknij dwukrotnie, aby edytować nagłówek',
    footerTip: 'Kliknij dwukrotnie, aby edytować stopkę'
  },
  accessibility: { selected: 'Zaznaczono: ', input: 'Dane wejściowe: ' },
  trace: {
    insert: 'Wstawiona zawartość',
    delete: 'Usunięta zawartość',
    author: 'Autor',
    time: 'Data i godzina',
    unknownAuthor: 'Nieznany autor'
  },
  validate: {
    required: 'To pole jest wymagane',
    minLength: 'Minimalna długość to {min}',
    maxLength: 'Maksymalna długość to {max}',
    pattern: 'Format jest nieprawidłowy',
    invalidNumber: 'Wprowadź prawidłową liczbę',
    min: 'Minimalna wartość to {min}',
    max: 'Maksymalna wartość to {max}',
    integer: 'Wprowadź liczbę całkowitą',
    precision: 'Dozwolone jest maksymalnie {precision} miejsc po przecinku',
    minDate: 'Data nie może być wcześniejsza niż {date}',
    maxDate: 'Data nie może być późniejsza niż {date}',
    minChecked: 'Wybierz co najmniej {count} elementy',
    maxChecked: 'Wybierz maksymalnie {count} elementy'
  }
}
