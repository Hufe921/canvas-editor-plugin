import { II18nLang } from '../interface'

export const nb: II18nLang = {
  contextmenu: {
    global: {
      cut: 'Klipp ut',
      copy: 'Kopier',
      paste: 'Lim inn',
      selectAll: 'Merk alt',
      print: 'Skriv ut'
    },
    control: { delete: 'Slett kontroll' },
    hyperlink: {
      delete: 'Slett hyperkobling',
      cancel: 'Avbryt hyperkobling',
      edit: 'Rediger hyperkobling'
    },
    image: {
      change: 'Endre bilde',
      saveAs: 'Lagre som bilde',
      textWrap: 'Tekstbryting',
      textWrapType: {
        embed: 'Integrert',
        upDown: 'Over og under',
        surround: 'Rundt',
        floatTop: 'Foran teksten',
        floatBottom: 'Bak teksten'
      }
    },
    table: {
      insertRowCol: 'Sett inn rad/kolonne',
      insertTopRow: 'Sett inn 1 rad over',
      insertBottomRow: 'Sett inn 1 rad under',
      insertLeftCol: 'Sett inn 1 kolonne til venstre',
      insertRightCol: 'Sett inn 1 kolonne til høyre',
      deleteRowCol: 'Slett rad/kolonne',
      deleteRow: 'Slett 1 rad',
      deleteCol: 'Slett 1 kolonne',
      deleteTable: 'Slett hele tabellen',
      mergeCell: 'Slå sammen celler',
      mergeCancelCell: 'Opphev sammenslåing av celler',
      autoFitToContent: 'Tilpass automatisk til innhold',
      autoFitToPage: 'Tilpass automatisk til vindu',
      verticalAlign: 'Loddrett justering',
      verticalAlignTop: 'Juster øverst',
      verticalAlignMiddle: 'Midtstill loddrett',
      verticalAlignBottom: 'Juster nederst',
      border: 'Tabellkantlinjer',
      borderAll: 'Alle kantlinjer',
      borderEmpty: 'Ingen kantlinjer',
      borderDash: 'Stiplede kantlinjer',
      borderExternal: 'Ytre kantlinjer',
      borderInternal: 'Indre kantlinjer',
      borderTd: 'Cellekantlinjer',
      borderTdTop: 'Øvre kantlinje',
      borderTdRight: 'Høyre kantlinje',
      borderTdBottom: 'Nedre kantlinje',
      borderTdLeft: 'Venstre kantlinje',
      borderTdForward: 'Diagonal nedover',
      borderTdBack: 'Diagonal oppover'
    }
  },
  datePicker: {
    now: 'Nå',
    confirm: 'Bekreft',
    return: 'Tilbake til dato',
    timeSelect: 'Velg klokkeslett',
    weeks: {
      sun: 'søn',
      mon: 'man',
      tue: 'tir',
      wed: 'ons',
      thu: 'tor',
      fri: 'fre',
      sat: 'lør'
    },
    year: 'År',
    month: 'Måned',
    months: {
      jan: 'Januar',
      feb: 'Februar',
      mar: 'Mars',
      apr: 'April',
      may: 'Mai',
      jun: 'Juni',
      jul: 'Juli',
      aug: 'August',
      sep: 'September',
      oct: 'Oktober',
      nov: 'November',
      dec: 'Desember'
    },
    hour: 'Time',
    minute: 'Minutt',
    second: 'Sekund'
  },
  frame: { header: 'Topptekst', footer: 'Bunntekst' },
  pageBreak: { displayName: 'Sideskift' },
  zone: {
    headerTip: 'Dobbeltklikk for å redigere toppteksten',
    footerTip: 'Dobbeltklikk for å redigere bunnteksten'
  },
  accessibility: { selected: 'Merket: ', input: 'Inndata: ' },
  trace: {
    insert: 'Satt inn innhold',
    delete: 'Slettet innhold',
    author: 'Forfatter',
    time: 'Dato og klokkeslett',
    unknownAuthor: 'Ukjent forfatter'
  },
  validate: {
    required: 'Dette feltet er obligatorisk',
    minLength: 'Minimumslengden er {min}',
    maxLength: 'Maksimumslengden er {max}',
    pattern: 'Formatet er ugyldig',
    invalidNumber: 'Skriv inn et gyldig tall',
    min: 'Minimumsverdien er {min}',
    max: 'Maksimumsverdien er {max}',
    integer: 'Skriv inn et heltall',
    precision: 'Maksimalt {precision} desimaler er tillatt',
    minDate: 'Datoen kan ikke være før {date}',
    maxDate: 'Datoen kan ikke være etter {date}',
    minChecked: 'Velg minst {count} elementer',
    maxChecked: 'Velg maksimalt {count} elementer'
  }
}
