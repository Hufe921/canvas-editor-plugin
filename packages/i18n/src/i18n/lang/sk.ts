import { II18nLang } from '../interface'

export const sk: II18nLang = {
  contextmenu: {
    global: {
      cut: 'Vystrihnúť',
      copy: 'Kopírovať',
      paste: 'Prilepiť',
      selectAll: 'Vybrať všetko',
      print: 'Tlačiť'
    },
    control: { delete: 'Odstrániť ovládací prvok' },
    hyperlink: {
      delete: 'Odstrániť prepojenie',
      cancel: 'Zrušiť prepojenie',
      edit: 'Upraviť prepojenie'
    },
    image: {
      change: 'Zmeniť obrázok',
      saveAs: 'Uložiť ako obrázok',
      textWrap: 'Obtiekanie textom',
      textWrapType: {
        embed: 'V riadku',
        upDown: 'Hore a dole',
        surround: 'Okolo',
        floatTop: 'Pred textom',
        floatBottom: 'Za textom'
      }
    },
    table: {
      insertRowCol: 'Vložiť riadok/stĺpec',
      insertTopRow: 'Vložiť 1 riadok nad',
      insertBottomRow: 'Vložiť 1 riadok pod',
      insertLeftCol: 'Vložiť 1 stĺpec vľavo',
      insertRightCol: 'Vložiť 1 stĺpec vpravo',
      deleteRowCol: 'Odstrániť riadok/stĺpec',
      deleteRow: 'Odstrániť 1 riadok',
      deleteCol: 'Odstrániť 1 stĺpec',
      deleteTable: 'Odstrániť celú tabuľku',
      mergeCell: 'Zlúčiť bunky',
      mergeCancelCell: 'Zrušiť zlúčenie buniek',
      autoFitToContent: 'Automaticky prispôsobiť obsahu',
      autoFitToPage: 'Automaticky prispôsobiť oknu',
      verticalAlign: 'Zvislé zarovnanie',
      verticalAlignTop: 'Zarovnať hore',
      verticalAlignMiddle: 'Zarovnať zvisle na stred',
      verticalAlignBottom: 'Zarovnať dolu',
      border: 'Orámovanie tabuľky',
      borderAll: 'Celé orámovanie',
      borderEmpty: 'Bez orámovania',
      borderDash: 'Čiarkované orámovanie',
      borderExternal: 'Vonkajšie orámovanie',
      borderInternal: 'Vnútorné orámovanie',
      borderTd: 'Orámovanie bunky',
      borderTdTop: 'Horné orámovanie',
      borderTdRight: 'Pravé orámovanie',
      borderTdBottom: 'Dolné orámovanie',
      borderTdLeft: 'Ľavé orámovanie',
      borderTdForward: 'Zostupná uhlopriečka',
      borderTdBack: 'Vzostupná uhlopriečka'
    }
  },
  datePicker: {
    now: 'Teraz',
    confirm: 'Potvrdiť',
    return: 'Späť na dátum',
    timeSelect: 'Vybrať čas',
    weeks: {
      sun: 'ne',
      mon: 'po',
      tue: 'ut',
      wed: 'st',
      thu: 'št',
      fri: 'pi',
      sat: 'so'
    },
    year: 'Rok',
    month: 'Mesiac',
    months: {
      jan: 'Január',
      feb: 'Február',
      mar: 'Marec',
      apr: 'Apríl',
      may: 'Máj',
      jun: 'Jún',
      jul: 'Júl',
      aug: 'August',
      sep: 'September',
      oct: 'Október',
      nov: 'November',
      dec: 'December'
    },
    hour: 'Hodina',
    minute: 'Minúta',
    second: 'Sekunda'
  },
  frame: { header: 'Hlavička', footer: 'Päta' },
  pageBreak: { displayName: 'Zalomenie strany' },
  zone: {
    headerTip: 'Dvojitým kliknutím upravíte hlavičku',
    footerTip: 'Dvojitým kliknutím upravíte pätu'
  },
  accessibility: { selected: 'Vybraté: ', input: 'Vstup: ' },
  trace: {
    insert: 'Vložený obsah',
    delete: 'Odstránený obsah',
    author: 'Autor',
    time: 'Dátum a čas',
    unknownAuthor: 'Neznámy autor'
  },
  validate: {
    required: 'Toto pole je povinné',
    minLength: 'Minimálna dĺžka je {min}',
    maxLength: 'Maximálna dĺžka je {max}',
    pattern: 'Formát je nesprávny',
    invalidNumber: 'Zadajte platné číslo',
    min: 'Minimálna hodnota je {min}',
    max: 'Maximálna hodnota je {max}',
    integer: 'Zadajte celé číslo',
    precision: 'Povolených je najviac {precision} desatinných miest',
    minDate: 'Dátum nesmie byť skorší ako {date}',
    maxDate: 'Dátum nesmie byť neskorší ako {date}',
    minChecked: 'Vyberte aspoň {count} položky',
    maxChecked: 'Vyberte najviac {count} položky'
  }
}
