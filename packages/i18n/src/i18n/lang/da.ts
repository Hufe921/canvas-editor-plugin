import { II18nLang } from '../interface'

export const da: II18nLang = {
  contextmenu: {
    global: {
      cut: 'Klip',
      copy: 'Kopiér',
      paste: 'Sæt ind',
      selectAll: 'Vælg alt',
      print: 'Udskriv'
    },
    control: { delete: 'Slet kontrolelement' },
    hyperlink: {
      delete: 'Slet hyperlink',
      cancel: 'Annuller hyperlink',
      edit: 'Rediger hyperlink'
    },
    image: {
      change: 'Skift billede',
      saveAs: 'Gem som billede',
      textWrap: 'Tekstombrydning',
      textWrapType: {
        embed: 'Integreret',
        upDown: 'Over og under',
        surround: 'Rundt om',
        floatTop: 'Foran teksten',
        floatBottom: 'Bag teksten'
      }
    },
    table: {
      insertRowCol: 'Indsæt række/kolonne',
      insertTopRow: 'Indsæt 1 række over',
      insertBottomRow: 'Indsæt 1 række under',
      insertLeftCol: 'Indsæt 1 kolonne til venstre',
      insertRightCol: 'Indsæt 1 kolonne til højre',
      deleteRowCol: 'Slet række/kolonne',
      deleteRow: 'Slet 1 række',
      deleteCol: 'Slet 1 kolonne',
      deleteTable: 'Slet hele tabellen',
      mergeCell: 'Flet celler',
      mergeCancelCell: 'Ophæv sammenfletning af celler',
      autoFitToContent: 'Tilpas automatisk til indhold',
      autoFitToPage: 'Tilpas automatisk til vindue',
      verticalAlign: 'Lodret justering',
      verticalAlignTop: 'Juster øverst',
      verticalAlignMiddle: 'Centrer lodret',
      verticalAlignBottom: 'Juster nederst',
      border: 'Tabelkanter',
      borderAll: 'Alle kanter',
      borderEmpty: 'Ingen kanter',
      borderDash: 'Stiplede kanter',
      borderExternal: 'Ydre kanter',
      borderInternal: 'Indre kanter',
      borderTd: 'Cellekanter',
      borderTdTop: 'Øverste kant',
      borderTdRight: 'Højre kant',
      borderTdBottom: 'Nederste kant',
      borderTdLeft: 'Venstre kant',
      borderTdForward: 'Diagonal nedad',
      borderTdBack: 'Diagonal opad'
    }
  },
  datePicker: {
    now: 'Nu',
    confirm: 'Bekræft',
    return: 'Tilbage til dato',
    timeSelect: 'Vælg tidspunkt',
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
      mar: 'Marts',
      apr: 'April',
      may: 'Maj',
      jun: 'Juni',
      jul: 'Juli',
      aug: 'August',
      sep: 'September',
      oct: 'Oktober',
      nov: 'November',
      dec: 'December'
    },
    hour: 'Time',
    minute: 'Minut',
    second: 'Sekund'
  },
  frame: { header: 'Sidehoved', footer: 'Sidefod' },
  pageBreak: { displayName: 'Sideskift' },
  zone: {
    headerTip: 'Dobbeltklik for at redigere sidehovedet',
    footerTip: 'Dobbeltklik for at redigere sidefoden'
  },
  accessibility: { selected: 'Valgt: ', input: 'Input: ' },
  trace: {
    insert: 'Indsat indhold',
    delete: 'Slettet indhold',
    author: 'Forfatter',
    time: 'Dato og klokkeslæt',
    unknownAuthor: 'Ukendt forfatter'
  },
  validate: {
    required: 'Dette felt skal udfyldes',
    minLength: 'Minimumslængden er {min}',
    maxLength: 'Maksimumslængden er {max}',
    pattern: 'Formatet er ugyldigt',
    invalidNumber: 'Indtast et gyldigt tal',
    min: 'Minimumsværdien er {min}',
    max: 'Maksimumsværdien er {max}',
    integer: 'Indtast et heltal',
    precision: 'Højst {precision} decimaler er tilladt',
    minDate: 'Datoen må ikke være før {date}',
    maxDate: 'Datoen må ikke være efter {date}',
    minChecked: 'Vælg mindst {count} elementer',
    maxChecked: 'Vælg højst {count} elementer'
  }
}
