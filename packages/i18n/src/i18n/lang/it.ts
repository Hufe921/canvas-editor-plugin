import { II18nLang } from '../interface'

export const it: II18nLang = {
  contextmenu: {
    global: {
      cut: 'Taglia',
      copy: 'Copia',
      paste: 'Incolla',
      selectAll: 'Seleziona tutto',
      print: 'Stampa'
    },
    control: { delete: 'Elimina controllo' },
    hyperlink: {
      delete: 'Elimina collegamento',
      cancel: 'Rimuovi collegamento',
      edit: 'Modifica collegamento'
    },
    image: {
      change: 'Cambia immagine',
      saveAs: 'Salva come immagine',
      textWrap: 'Disposizione testo',
      textWrapType: {
        embed: 'In linea',
        upDown: 'Sopra e sotto',
        surround: 'Attorno al testo',
        floatTop: 'Davanti al testo',
        floatBottom: 'Dietro al testo'
      }
    },
    table: {
      insertRowCol: 'Inserisci riga/colonna',
      insertTopRow: 'Inserisci 1 riga sopra',
      insertBottomRow: 'Inserisci 1 riga sotto',
      insertLeftCol: 'Inserisci 1 colonna a sinistra',
      insertRightCol: 'Inserisci 1 colonna a destra',
      deleteRowCol: 'Elimina riga/colonna',
      deleteRow: 'Elimina 1 riga',
      deleteCol: 'Elimina 1 colonna',
      deleteTable: 'Elimina intera tabella',
      mergeCell: 'Unisci celle',
      mergeCancelCell: 'Annulla unione celle',
      autoFitToContent: 'Adatta automaticamente al contenuto',
      autoFitToPage: 'Adatta automaticamente alla finestra',
      verticalAlign: 'Allineamento verticale',
      verticalAlignTop: 'Allinea in alto',
      verticalAlignMiddle: 'Centra verticalmente',
      verticalAlignBottom: 'Allinea in basso',
      border: 'Bordi tabella',
      borderAll: 'Tutti i bordi',
      borderEmpty: 'Nessun bordo',
      borderDash: 'Bordi tratteggiati',
      borderExternal: 'Bordi esterni',
      borderInternal: 'Bordi interni',
      borderTd: 'Bordi cella',
      borderTdTop: 'Bordo superiore',
      borderTdRight: 'Bordo destro',
      borderTdBottom: 'Bordo inferiore',
      borderTdLeft: 'Bordo sinistro',
      borderTdForward: 'Diagonale discendente',
      borderTdBack: 'Diagonale ascendente'
    }
  },
  datePicker: {
    now: 'Adesso',
    confirm: 'Conferma',
    return: 'Torna alla data',
    timeSelect: 'Seleziona ora',
    weeks: {
      sun: 'dom',
      mon: 'lun',
      tue: 'mar',
      wed: 'mer',
      thu: 'gio',
      fri: 'ven',
      sat: 'sab'
    },
    year: 'Anno',
    month: 'Mese',
    months: {
      jan: 'Gennaio',
      feb: 'Febbraio',
      mar: 'Marzo',
      apr: 'Aprile',
      may: 'Maggio',
      jun: 'Giugno',
      jul: 'Luglio',
      aug: 'Agosto',
      sep: 'Settembre',
      oct: 'Ottobre',
      nov: 'Novembre',
      dec: 'Dicembre'
    },
    hour: 'Ora',
    minute: 'Minuto',
    second: 'Secondo'
  },
  frame: { header: 'Intestazione', footer: 'Piè di pagina' },
  pageBreak: { displayName: 'Interruzione di pagina' },
  zone: {
    headerTip: 'Fai doppio clic per modificare l’intestazione',
    footerTip: 'Fai doppio clic per modificare il piè di pagina'
  },
  accessibility: { selected: 'Selezionato: ', input: 'Input: ' },
  trace: {
    insert: 'Contenuto inserito',
    delete: 'Contenuto eliminato',
    author: 'Autore',
    time: 'Data e ora',
    unknownAuthor: 'Autore sconosciuto'
  },
  validate: {
    required: 'Questo campo è obbligatorio',
    minLength: 'La lunghezza minima è {min}',
    maxLength: 'La lunghezza massima è {max}',
    pattern: 'Il formato non è corretto',
    invalidNumber: 'Inserisci un numero valido',
    min: 'Il valore minimo è {min}',
    max: 'Il valore massimo è {max}',
    integer: 'Inserisci un numero intero',
    precision: 'Sono consentite al massimo {precision} cifre decimali',
    minDate: 'La data non può essere precedente al {date}',
    maxDate: 'La data non può essere successiva al {date}',
    minChecked: 'Seleziona almeno {count} elementi',
    maxChecked: 'Seleziona al massimo {count} elementi'
  }
}
