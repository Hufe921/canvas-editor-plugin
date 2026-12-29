import { II18nLang } from '../interface'

export const de: II18nLang = {
  contextmenu: {
    global: {
      cut: 'Ausschneiden',
      copy: 'Kopieren',
      paste: 'Einfügen',
      selectAll: 'Alles auswählen',
      print: 'Drucken'
    },
    control: { delete: 'Steuerelement löschen' },
    hyperlink: {
      delete: 'Link löschen',
      cancel: 'Link entfernen',
      edit: 'Link bearbeiten'
    },
    image: {
      change: 'Bild ändern',
      saveAs: 'Als Bild speichern',
      textWrap: 'Textumbruch',
      textWrapType: {
        embed: 'In Zeile',
        upDown: 'Oben und unten',
        surround: 'Umlaufend',
        floatTop: 'Vor dem Text',
        floatBottom: 'Hinter dem Text'
      }
    },
    table: {
      insertRowCol: 'Zeile oder Spalte einfügen',
      insertTopRow: 'Zeile oberhalb einfügen',
      insertBottomRow: 'Zeile unterhalb einfügen',
      insertLeftCol: 'Spalte links einfügen',
      insertRightCol: 'Spalte rechts einfügen',
      deleteRowCol: 'Zeile oder Spalte löschen',
      deleteRow: 'Eine Zeile löschen',
      deleteCol: 'Eine Spalte löschen',
      deleteTable: 'Gesamte Tabelle löschen',
      mergeCell: 'Zellen verbinden',
      mergeCancelCell: 'Zellverbund aufheben',
      autoFitToContent: 'Automatisch an Inhalt anpassen',
      autoFitToPage: 'Automatisch an Fenster anpassen',
      verticalAlign: 'Vertikale Ausrichtung',
      verticalAlignTop: 'Oben ausrichten',
      verticalAlignMiddle: 'Vertikal zentrieren',
      verticalAlignBottom: 'Unten ausrichten',
      border: 'Tabellenrahmen',
      borderAll: 'Alle Rahmenlinien',
      borderEmpty: 'Keine Rahmenlinien',
      borderDash: 'Gestrichelte Rahmenlinien',
      borderExternal: 'Außenrahmen',
      borderInternal: 'Innenrahmen',
      borderTd: 'Zellenrahmen',
      borderTdTop: 'Oberer Rahmen',
      borderTdRight: 'Rechter Rahmen',
      borderTdBottom: 'Unterer Rahmen',
      borderTdLeft: 'Linker Rahmen',
      borderTdForward: 'Diagonale abwärts',
      borderTdBack: 'Diagonale aufwärts'
    }
  },
  datePicker: {
    now: 'Jetzt',
    confirm: 'Bestätigen',
    return: 'Zurück zum Datum',
    timeSelect: 'Zeit auswählen',
    weeks: {
      sun: 'So',
      mon: 'Mo',
      tue: 'Di',
      wed: 'Mi',
      thu: 'Do',
      fri: 'Fr',
      sat: 'Sa'
    },
    year: 'Jahr',
    month: 'Monat',
    months: {
      jan: 'Jan.',
      feb: 'Feb.',
      mar: 'März',
      apr: 'Apr.',
      may: 'Mai',
      jun: 'Juni',
      jul: 'Juli',
      aug: 'Aug.',
      sep: 'Sept.',
      oct: 'Okt.',
      nov: 'Nov.',
      dec: 'Dez.'
    },
    hour: 'Stunde',
    minute: 'Minute',
    second: 'Sekunde'
  },
  frame: { header: 'Kopfzeile', footer: 'Fußzeile' },
  pageBreak: { displayName: 'Seitenumbruch' },
  zone: {
    headerTip: 'Doppelklicken, um die Kopfzeile zu bearbeiten',
    footerTip: 'Doppelklicken, um die Fußzeile zu bearbeiten'
  },
  accessibility: { selected: 'Ausgewählt: ', input: 'Eingabe: ' },
  trace: {
    insert: 'Eingefügter Inhalt',
    delete: 'Gelöschter Inhalt',
    author: 'Autor',
    time: 'Zeit',
    unknownAuthor: 'Unbekannter Autor'
  },
  validate: {
    required: 'Dieses Feld ist erforderlich',
    minLength: 'Die Mindestlänge ist {min}',
    maxLength: 'Die Höchstlänge ist {max}',
    pattern: 'Ungültiges Format',
    invalidNumber: 'Bitte eine gültige Zahl eingeben',
    min: 'Der Mindestwert ist {min}',
    max: 'Der Höchstwert ist {max}',
    integer: 'Der Wert muss eine ganze Zahl sein',
    precision: 'Bis zu {precision} Dezimalstellen',
    minDate: 'Das Datum darf nicht vor dem {date} liegen',
    maxDate: 'Das Datum darf nicht nach dem {date} liegen',
    minChecked: 'Mindestens {count} Element(e) auswählen',
    maxChecked: 'Höchstens {count} Element(e) auswählen'
  }
}
