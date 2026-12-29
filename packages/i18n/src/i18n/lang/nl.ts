import { II18nLang } from '../interface'

export const nl: II18nLang = {
  contextmenu: {
    global: {
      cut: 'Knippen',
      copy: 'Kopiëren',
      paste: 'Plakken',
      selectAll: 'Alles selecteren',
      print: 'Afdrukken'
    },
    control: { delete: 'Besturingselement verwijderen' },
    hyperlink: {
      delete: 'Koppeling verwijderen',
      cancel: 'Koppeling opheffen',
      edit: 'Koppeling bewerken'
    },
    image: {
      change: 'Afbeelding wijzigen',
      saveAs: 'Opslaan als afbeelding',
      textWrap: 'Tekstomloop',
      textWrapType: {
        embed: 'In lijn',
        upDown: 'Boven en onder',
        surround: 'Rondom',
        floatTop: 'Voor tekst',
        floatBottom: 'Achter tekst'
      }
    },
    table: {
      insertRowCol: 'Rij/kolom invoegen',
      insertTopRow: '1 rij boven invoegen',
      insertBottomRow: '1 rij onder invoegen',
      insertLeftCol: '1 kolom links invoegen',
      insertRightCol: '1 kolom rechts invoegen',
      deleteRowCol: 'Rij/kolom verwijderen',
      deleteRow: '1 rij verwijderen',
      deleteCol: '1 kolom verwijderen',
      deleteTable: 'Hele tabel verwijderen',
      mergeCell: 'Cellen samenvoegen',
      mergeCancelCell: 'Samenvoeging van cellen opheffen',
      autoFitToContent: 'Automatisch aanpassen aan inhoud',
      autoFitToPage: 'Automatisch aanpassen aan venster',
      verticalAlign: 'Verticale uitlijning',
      verticalAlignTop: 'Boven uitlijnen',
      verticalAlignMiddle: 'Verticaal centreren',
      verticalAlignBottom: 'Onder uitlijnen',
      border: 'Tabelranden',
      borderAll: 'Alle randen',
      borderEmpty: 'Geen randen',
      borderDash: 'Streepjesranden',
      borderExternal: 'Buitenranden',
      borderInternal: 'Binnenranden',
      borderTd: 'Celranden',
      borderTdTop: 'Bovenrand',
      borderTdRight: 'Rechterrand',
      borderTdBottom: 'Onderrand',
      borderTdLeft: 'Linkerrand',
      borderTdForward: 'Diagonaal aflopend',
      borderTdBack: 'Diagonaal oplopend'
    }
  },
  datePicker: {
    now: 'Nu',
    confirm: 'Bevestigen',
    return: 'Terug naar datum',
    timeSelect: 'Tijd selecteren',
    weeks: {
      sun: 'zo',
      mon: 'ma',
      tue: 'di',
      wed: 'wo',
      thu: 'do',
      fri: 'vr',
      sat: 'za'
    },
    year: 'Jaar',
    month: 'Maand',
    months: {
      jan: 'Januari',
      feb: 'Februari',
      mar: 'Maart',
      apr: 'April',
      may: 'Mei',
      jun: 'Juni',
      jul: 'Juli',
      aug: 'Augustus',
      sep: 'September',
      oct: 'Oktober',
      nov: 'November',
      dec: 'December'
    },
    hour: 'Uur',
    minute: 'Minuut',
    second: 'Seconde'
  },
  frame: { header: 'Koptekst', footer: 'Voettekst' },
  pageBreak: { displayName: 'Pagina-einde' },
  zone: {
    headerTip: 'Dubbelklik om de koptekst te bewerken',
    footerTip: 'Dubbelklik om de voettekst te bewerken'
  },
  accessibility: { selected: 'Geselecteerd: ', input: 'Invoer: ' },
  trace: {
    insert: 'Ingevoegde inhoud',
    delete: 'Verwijderde inhoud',
    author: 'Auteur',
    time: 'Datum en tijd',
    unknownAuthor: 'Onbekende auteur'
  },
  validate: {
    required: 'Dit veld is verplicht',
    minLength: 'De minimale lengte is {min}',
    maxLength: 'De maximale lengte is {max}',
    pattern: 'De indeling is onjuist',
    invalidNumber: 'Voer een geldig getal in',
    min: 'De minimumwaarde is {min}',
    max: 'De maximumwaarde is {max}',
    integer: 'Voer een geheel getal in',
    precision: 'Maximaal {precision} decimalen toegestaan',
    minDate: 'De datum mag niet vóór {date} liggen',
    maxDate: 'De datum mag niet na {date} liggen',
    minChecked: 'Selecteer minimaal {count} items',
    maxChecked: 'Selecteer maximaal {count} items'
  }
}
