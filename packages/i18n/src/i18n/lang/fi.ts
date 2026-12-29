import { II18nLang } from '../interface'

export const fi: II18nLang = {
  contextmenu: {
    global: {
      cut: 'Leikkaa',
      copy: 'Kopioi',
      paste: 'Liitä',
      selectAll: 'Valitse kaikki',
      print: 'Tulosta'
    },
    control: { delete: 'Poista ohjausobjekti' },
    hyperlink: {
      delete: 'Poista hyperlinkki',
      cancel: 'Peruuta hyperlinkki',
      edit: 'Muokkaa hyperlinkkiä'
    },
    image: {
      change: 'Vaihda kuva',
      saveAs: 'Tallenna kuvana',
      textWrap: 'Tekstinkiertäminen',
      textWrapType: {
        embed: 'Tekstin mukana',
        upDown: 'Ylä- ja alapuolella',
        surround: 'Ympäröivä',
        floatTop: 'Tekstin edessä',
        floatBottom: 'Tekstin takana'
      }
    },
    table: {
      insertRowCol: 'Lisää rivi/sarake',
      insertTopRow: 'Lisää 1 rivi yläpuolelle',
      insertBottomRow: 'Lisää 1 rivi alapuolelle',
      insertLeftCol: 'Lisää 1 sarake vasemmalle',
      insertRightCol: 'Lisää 1 sarake oikealle',
      deleteRowCol: 'Poista rivi/sarake',
      deleteRow: 'Poista 1 rivi',
      deleteCol: 'Poista 1 sarake',
      deleteTable: 'Poista koko taulukko',
      mergeCell: 'Yhdistä solut',
      mergeCancelCell: 'Pure solujen yhdistäminen',
      autoFitToContent: 'Sovita automaattisesti sisällön mukaan',
      autoFitToPage: 'Sovita automaattisesti ikkunaan',
      verticalAlign: 'Pystysuuntainen tasaus',
      verticalAlignTop: 'Tasaa ylös',
      verticalAlignMiddle: 'Keskitä pystysuunnassa',
      verticalAlignBottom: 'Tasaa alas',
      border: 'Taulukon reunat',
      borderAll: 'Kaikki reunat',
      borderEmpty: 'Ei reunoja',
      borderDash: 'Katkoviivareunat',
      borderExternal: 'Ulkoreunat',
      borderInternal: 'Sisäreunat',
      borderTd: 'Solun reunat',
      borderTdTop: 'Yläreuna',
      borderTdRight: 'Oikea reuna',
      borderTdBottom: 'Alareuna',
      borderTdLeft: 'Vasen reuna',
      borderTdForward: 'Laskeva diagonaali',
      borderTdBack: 'Nouseva diagonaali'
    }
  },
  datePicker: {
    now: 'Nyt',
    confirm: 'Vahvista',
    return: 'Palaa päivämäärään',
    timeSelect: 'Valitse aika',
    weeks: {
      sun: 'su',
      mon: 'ma',
      tue: 'ti',
      wed: 'ke',
      thu: 'to',
      fri: 'pe',
      sat: 'la'
    },
    year: 'Vuosi',
    month: 'Kuukausi',
    months: {
      jan: 'Tammikuu',
      feb: 'Helmikuu',
      mar: 'Maaliskuu',
      apr: 'Huhtikuu',
      may: 'Toukokuu',
      jun: 'Kesäkuu',
      jul: 'Heinäkuu',
      aug: 'Elokuu',
      sep: 'Syyskuu',
      oct: 'Lokakuu',
      nov: 'Marraskuu',
      dec: 'Joulukuu'
    },
    hour: 'Tunti',
    minute: 'Minuutti',
    second: 'Sekunti'
  },
  frame: { header: 'Ylätunniste', footer: 'Alatunniste' },
  pageBreak: { displayName: 'Sivunvaihto' },
  zone: {
    headerTip: 'Kaksoisnapsauta muokataksesi ylätunnistetta',
    footerTip: 'Kaksoisnapsauta muokataksesi alatunnistetta'
  },
  accessibility: { selected: 'Valittu: ', input: 'Syöte: ' },
  trace: {
    insert: 'Lisätty sisältö',
    delete: 'Poistettu sisältö',
    author: 'Tekijä',
    time: 'Päivämäärä ja aika',
    unknownAuthor: 'Tuntematon tekijä'
  },
  validate: {
    required: 'Tämä kenttä on pakollinen',
    minLength: 'Vähimmäispituus on {min}',
    maxLength: 'Enimmäispituus on {max}',
    pattern: 'Muoto on virheellinen',
    invalidNumber: 'Anna kelvollinen numero',
    min: 'Pienin arvo on {min}',
    max: 'Suurin arvo on {max}',
    integer: 'Anna kokonaisluku',
    precision: 'Enintään {precision} desimaalia sallitaan',
    minDate: 'Päivämäärä ei voi olla ennen {date}',
    maxDate: 'Päivämäärä ei voi olla jälkeen {date}',
    minChecked: 'Valitse vähintään {count} kohdetta',
    maxChecked: 'Valitse enintään {count} kohdetta'
  }
}
