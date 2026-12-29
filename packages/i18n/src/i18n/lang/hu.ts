import { II18nLang } from '../interface'

export const hu: II18nLang = {
  contextmenu: {
    global: {
      cut: 'Kivágás',
      copy: 'Másolás',
      paste: 'Beillesztés',
      selectAll: 'Az összes kijelölése',
      print: 'Nyomtatás'
    },
    control: { delete: 'Vezérlő törlése' },
    hyperlink: {
      delete: 'Hiperhivatkozás törlése',
      cancel: 'Hiperhivatkozás megszüntetése',
      edit: 'Hiperhivatkozás szerkesztése'
    },
    image: {
      change: 'Kép módosítása',
      saveAs: 'Mentés képként',
      textWrap: 'Szövegkörülfutás',
      textWrapType: {
        embed: 'Beágyazva',
        upDown: 'Felül és alul',
        surround: 'Körülötte',
        floatTop: 'Szöveg előtt',
        floatBottom: 'Szöveg mögött'
      }
    },
    table: {
      insertRowCol: 'Sor/oszlop beszúrása',
      insertTopRow: '1 sor beszúrása fölé',
      insertBottomRow: '1 sor beszúrása alá',
      insertLeftCol: '1 oszlop beszúrása balra',
      insertRightCol: '1 oszlop beszúrása jobbra',
      deleteRowCol: 'Sor/oszlop törlése',
      deleteRow: '1 sor törlése',
      deleteCol: '1 oszlop törlése',
      deleteTable: 'A teljes táblázat törlése',
      mergeCell: 'Cellák egyesítése',
      mergeCancelCell: 'Cellaegyesítés megszüntetése',
      autoFitToContent: 'Automatikus igazítás a tartalomhoz',
      autoFitToPage: 'Automatikus igazítás az ablakhoz',
      verticalAlign: 'Függőleges igazítás',
      verticalAlignTop: 'Igazítás felülre',
      verticalAlignMiddle: 'Középre igazítás függőlegesen',
      verticalAlignBottom: 'Igazítás alulra',
      border: 'Táblázat szegélyei',
      borderAll: 'Minden szegély',
      borderEmpty: 'Nincs szegély',
      borderDash: 'Szaggatott szegély',
      borderExternal: 'Külső szegélyek',
      borderInternal: 'Belső szegélyek',
      borderTd: 'Cella szegélyei',
      borderTdTop: 'Felső szegély',
      borderTdRight: 'Jobb szegély',
      borderTdBottom: 'Alsó szegély',
      borderTdLeft: 'Bal szegély',
      borderTdForward: 'Csökkenő átló',
      borderTdBack: 'Növekvő átló'
    }
  },
  datePicker: {
    now: 'Most',
    confirm: 'Megerősítés',
    return: 'Vissza a dátumhoz',
    timeSelect: 'Időpont kiválasztása',
    weeks: {
      sun: 'V',
      mon: 'H',
      tue: 'K',
      wed: 'Sze',
      thu: 'Cs',
      fri: 'P',
      sat: 'Szo'
    },
    year: 'Év',
    month: 'Hónap',
    months: {
      jan: 'Január',
      feb: 'Február',
      mar: 'Március',
      apr: 'Április',
      may: 'Május',
      jun: 'Június',
      jul: 'Július',
      aug: 'Augusztus',
      sep: 'Szeptember',
      oct: 'Október',
      nov: 'November',
      dec: 'December'
    },
    hour: 'Óra',
    minute: 'Perc',
    second: 'Másodperc'
  },
  frame: { header: 'Élőfej', footer: 'Élőláb' },
  pageBreak: { displayName: 'Oldaltörés' },
  zone: {
    headerTip: 'Kattintson duplán az élőfej szerkesztéséhez',
    footerTip: 'Kattintson duplán az élőláb szerkesztéséhez'
  },
  accessibility: { selected: 'Kijelölve: ', input: 'Bevitel: ' },
  trace: {
    insert: 'Beszúrt tartalom',
    delete: 'Törölt tartalom',
    author: 'Szerző',
    time: 'Dátum és idő',
    unknownAuthor: 'Ismeretlen szerző'
  },
  validate: {
    required: 'Ez a mező kötelező',
    minLength: 'A minimális hossz {min}',
    maxLength: 'A maximális hossz {max}',
    pattern: 'A formátum érvénytelen',
    invalidNumber: 'Adjon meg érvényes számot',
    min: 'A minimális érték {min}',
    max: 'A maximális érték {max}',
    integer: 'Adjon meg egész számot',
    precision: 'Legfeljebb {precision} tizedesjegy engedélyezett',
    minDate: 'A dátum nem lehet korábbi, mint {date}',
    maxDate: 'A dátum nem lehet későbbi, mint {date}',
    minChecked: 'Válasszon legalább {count} elemet',
    maxChecked: 'Válasszon legfeljebb {count} elemet'
  }
}
