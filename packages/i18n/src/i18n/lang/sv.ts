import { II18nLang } from '../interface'

export const sv: II18nLang = {
  contextmenu: {
    global: {
      cut: 'Klipp ut',
      copy: 'Kopiera',
      paste: 'Klistra in',
      selectAll: 'Markera allt',
      print: 'Skriv ut'
    },
    control: { delete: 'Ta bort kontroll' },
    hyperlink: {
      delete: 'Ta bort hyperlänk',
      cancel: 'Avbryt hyperlänk',
      edit: 'Redigera hyperlänk'
    },
    image: {
      change: 'Ändra bild',
      saveAs: 'Spara som bild',
      textWrap: 'Textflöde',
      textWrapType: {
        embed: 'I linje',
        upDown: 'Ovanför och nedanför',
        surround: 'Runt',
        floatTop: 'Framför texten',
        floatBottom: 'Bakom texten'
      }
    },
    table: {
      insertRowCol: 'Infoga rad/kolumn',
      insertTopRow: 'Infoga 1 rad ovanför',
      insertBottomRow: 'Infoga 1 rad nedanför',
      insertLeftCol: 'Infoga 1 kolumn till vänster',
      insertRightCol: 'Infoga 1 kolumn till höger',
      deleteRowCol: 'Ta bort rad/kolumn',
      deleteRow: 'Ta bort 1 rad',
      deleteCol: 'Ta bort 1 kolumn',
      deleteTable: 'Ta bort hela tabellen',
      mergeCell: 'Sammanfoga celler',
      mergeCancelCell: 'Dela celler',
      autoFitToContent: 'Autopassa efter innehåll',
      autoFitToPage: 'Autopassa efter fönster',
      verticalAlign: 'Lodrät justering',
      verticalAlignTop: 'Justera uppåt',
      verticalAlignMiddle: 'Centrera lodrätt',
      verticalAlignBottom: 'Justera nedåt',
      border: 'Tabellkantlinjer',
      borderAll: 'Alla kantlinjer',
      borderEmpty: 'Inga kantlinjer',
      borderDash: 'Streckade kantlinjer',
      borderExternal: 'Yttre kantlinjer',
      borderInternal: 'Inre kantlinjer',
      borderTd: 'Cellkantlinjer',
      borderTdTop: 'Övre kantlinje',
      borderTdRight: 'Höger kantlinje',
      borderTdBottom: 'Nedre kantlinje',
      borderTdLeft: 'Vänster kantlinje',
      borderTdForward: 'Diagonal nedåt',
      borderTdBack: 'Diagonal uppåt'
    }
  },
  datePicker: {
    now: 'Nu',
    confirm: 'Bekräfta',
    return: 'Tillbaka till datum',
    timeSelect: 'Välj tid',
    weeks: {
      sun: 'sön',
      mon: 'mån',
      tue: 'tis',
      wed: 'ons',
      thu: 'tor',
      fri: 'fre',
      sat: 'lör'
    },
    year: 'År',
    month: 'Månad',
    months: {
      jan: 'Januari',
      feb: 'Februari',
      mar: 'Mars',
      apr: 'April',
      may: 'Maj',
      jun: 'Juni',
      jul: 'Juli',
      aug: 'Augusti',
      sep: 'September',
      oct: 'Oktober',
      nov: 'November',
      dec: 'December'
    },
    hour: 'Timme',
    minute: 'Minut',
    second: 'Sekund'
  },
  frame: { header: 'Sidhuvud', footer: 'Sidfot' },
  pageBreak: { displayName: 'Sidbrytning' },
  zone: {
    headerTip: 'Dubbelklicka för att redigera sidhuvudet',
    footerTip: 'Dubbelklicka för att redigera sidfoten'
  },
  accessibility: { selected: 'Markerat: ', input: 'Inmatning: ' },
  trace: {
    insert: 'Infogat innehåll',
    delete: 'Borttaget innehåll',
    author: 'Författare',
    time: 'Datum och tid',
    unknownAuthor: 'Okänd författare'
  },
  validate: {
    required: 'Det här fältet är obligatoriskt',
    minLength: 'Minsta längd är {min}',
    maxLength: 'Största längd är {max}',
    pattern: 'Formatet är felaktigt',
    invalidNumber: 'Ange ett giltigt nummer',
    min: 'Minimivärdet är {min}',
    max: 'Maximivärdet är {max}',
    integer: 'Ange ett heltal',
    precision: 'Högst {precision} decimaler tillåts',
    minDate: 'Datumet får inte vara före {date}',
    maxDate: 'Datumet får inte vara efter {date}',
    minChecked: 'Välj minst {count} objekt',
    maxChecked: 'Välj högst {count} objekt'
  }
}
