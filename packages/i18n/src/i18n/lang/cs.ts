import { II18nLang } from '../interface'

export const cs: II18nLang = {
  contextmenu: {
    global: {
      cut: 'Vyříznout',
      copy: 'Kopírovat',
      paste: 'Vložit',
      selectAll: 'Vybrat vše',
      print: 'Tisknout'
    },
    control: { delete: 'Odstranit ovládací prvek' },
    hyperlink: {
      delete: 'Odstranit odkaz',
      cancel: 'Zrušit odkaz',
      edit: 'Upravit odkaz'
    },
    image: {
      change: 'Změnit obrázek',
      saveAs: 'Uložit jako obrázek',
      textWrap: 'Obtékání textem',
      textWrapType: {
        embed: 'V řádku',
        upDown: 'Nahoře a dole',
        surround: 'Kolem',
        floatTop: 'Před textem',
        floatBottom: 'Za textem'
      }
    },
    table: {
      insertRowCol: 'Vložit řádek/sloupec',
      insertTopRow: 'Vložit 1 řádek nad',
      insertBottomRow: 'Vložit 1 řádek pod',
      insertLeftCol: 'Vložit 1 sloupec vlevo',
      insertRightCol: 'Vložit 1 sloupec vpravo',
      deleteRowCol: 'Odstranit řádek/sloupec',
      deleteRow: 'Odstranit 1 řádek',
      deleteCol: 'Odstranit 1 sloupec',
      deleteTable: 'Odstranit celou tabulku',
      mergeCell: 'Sloučit buňky',
      mergeCancelCell: 'Zrušit sloučení buněk',
      autoFitToContent: 'Automaticky přizpůsobit obsahu',
      autoFitToPage: 'Automaticky přizpůsobit oknu',
      verticalAlign: 'Svislé zarovnání',
      verticalAlignTop: 'Zarovnat nahoru',
      verticalAlignMiddle: 'Zarovnat svisle na střed',
      verticalAlignBottom: 'Zarovnat dolů',
      border: 'Ohraničení tabulky',
      borderAll: 'Všechna ohraničení',
      borderEmpty: 'Bez ohraničení',
      borderDash: 'Čárkované ohraničení',
      borderExternal: 'Vnější ohraničení',
      borderInternal: 'Vnitřní ohraničení',
      borderTd: 'Ohraničení buňky',
      borderTdTop: 'Horní ohraničení',
      borderTdRight: 'Pravé ohraničení',
      borderTdBottom: 'Dolní ohraničení',
      borderTdLeft: 'Levé ohraničení',
      borderTdForward: 'Sestupná diagonála',
      borderTdBack: 'Vzestupná diagonála'
    }
  },
  datePicker: {
    now: 'Nyní',
    confirm: 'Potvrdit',
    return: 'Zpět na datum',
    timeSelect: 'Vybrat čas',
    weeks: {
      sun: 'ne',
      mon: 'po',
      tue: 'út',
      wed: 'st',
      thu: 'čt',
      fri: 'pá',
      sat: 'so'
    },
    year: 'Rok',
    month: 'Měsíc',
    months: {
      jan: 'Leden',
      feb: 'Únor',
      mar: 'Březen',
      apr: 'Duben',
      may: 'Květen',
      jun: 'Červen',
      jul: 'Červenec',
      aug: 'Srpen',
      sep: 'Září',
      oct: 'Říjen',
      nov: 'Listopad',
      dec: 'Prosinec'
    },
    hour: 'Hodina',
    minute: 'Minuta',
    second: 'Sekunda'
  },
  frame: { header: 'Záhlaví', footer: 'Zápatí' },
  pageBreak: { displayName: 'Konec stránky' },
  zone: {
    headerTip: 'Poklepáním upravíte záhlaví',
    footerTip: 'Poklepáním upravíte zápatí'
  },
  accessibility: { selected: 'Vybráno: ', input: 'Vstup: ' },
  trace: {
    insert: 'Vložený obsah',
    delete: 'Odstraněný obsah',
    author: 'Autor',
    time: 'Datum a čas',
    unknownAuthor: 'Neznámý autor'
  },
  validate: {
    required: 'Toto pole je povinné',
    minLength: 'Minimální délka je {min}',
    maxLength: 'Maximální délka je {max}',
    pattern: 'Formát je nesprávný',
    invalidNumber: 'Zadejte platné číslo',
    min: 'Minimální hodnota je {min}',
    max: 'Maximální hodnota je {max}',
    integer: 'Zadejte celé číslo',
    precision: 'Je povoleno nejvýše {precision} desetinných míst',
    minDate: 'Datum nesmí být dříve než {date}',
    maxDate: 'Datum nesmí být později než {date}',
    minChecked: 'Vyberte alespoň {count} položky',
    maxChecked: 'Vyberte nejvýše {count} položky'
  }
}
