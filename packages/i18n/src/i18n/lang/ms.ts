import { II18nLang } from '../interface'

export const ms: II18nLang = {
  contextmenu: {
    global: {
      cut: 'Potong',
      copy: 'Salin',
      paste: 'Tampal',
      selectAll: 'Pilih semua',
      print: 'Cetak'
    },
    control: { delete: 'Padam kawalan' },
    hyperlink: {
      delete: 'Padam hiperpautan',
      cancel: 'Batalkan hiperpautan',
      edit: 'Edit hiperpautan'
    },
    image: {
      change: 'Tukar imej',
      saveAs: 'Simpan sebagai imej',
      textWrap: 'Balutan teks',
      textWrapType: {
        embed: 'Sebaris',
        upDown: 'Atas dan bawah',
        surround: 'Sekeliling',
        floatTop: 'Di hadapan teks',
        floatBottom: 'Di belakang teks'
      }
    },
    table: {
      insertRowCol: 'Sisipkan baris/lajur',
      insertTopRow: 'Sisipkan 1 baris di atas',
      insertBottomRow: 'Sisipkan 1 baris di bawah',
      insertLeftCol: 'Sisipkan 1 lajur di kiri',
      insertRightCol: 'Sisipkan 1 lajur di kanan',
      deleteRowCol: 'Padam baris/lajur',
      deleteRow: 'Padam 1 baris',
      deleteCol: 'Padam 1 lajur',
      deleteTable: 'Padam seluruh jadual',
      mergeCell: 'Cantumkan sel',
      mergeCancelCell: 'Batalkan cantuman sel',
      autoFitToContent: 'Suai automatik mengikut kandungan',
      autoFitToPage: 'Suai automatik mengikut tetingkap',
      verticalAlign: 'Penjajaran menegak',
      verticalAlignTop: 'Jajar atas',
      verticalAlignMiddle: 'Jajar tengah menegak',
      verticalAlignBottom: 'Jajar bawah',
      border: 'Sempadan jadual',
      borderAll: 'Semua sempadan',
      borderEmpty: 'Tiada sempadan',
      borderDash: 'Sempadan putus-putus',
      borderExternal: 'Sempadan luar',
      borderInternal: 'Sempadan dalam',
      borderTd: 'Sempadan sel',
      borderTdTop: 'Sempadan atas',
      borderTdRight: 'Sempadan kanan',
      borderTdBottom: 'Sempadan bawah',
      borderTdLeft: 'Sempadan kiri',
      borderTdForward: 'Pepenjuru menurun',
      borderTdBack: 'Pepenjuru menaik'
    }
  },
  datePicker: {
    now: 'Sekarang',
    confirm: 'Sahkan',
    return: 'Kembali ke tarikh',
    timeSelect: 'Pilih masa',
    weeks: {
      sun: 'Ahd',
      mon: 'Isn',
      tue: 'Sel',
      wed: 'Rab',
      thu: 'Kha',
      fri: 'Jum',
      sat: 'Sab'
    },
    year: 'Tahun',
    month: 'Bulan',
    months: {
      jan: 'Januari',
      feb: 'Februari',
      mar: 'Mac',
      apr: 'April',
      may: 'Mei',
      jun: 'Jun',
      jul: 'Julai',
      aug: 'Ogos',
      sep: 'September',
      oct: 'Oktober',
      nov: 'November',
      dec: 'Disember'
    },
    hour: 'Jam',
    minute: 'Minit',
    second: 'Saat'
  },
  frame: { header: 'Pengepala', footer: 'Pengaki' },
  pageBreak: { displayName: 'Pemisah halaman' },
  zone: {
    headerTip: 'Klik dua kali untuk mengedit pengepala',
    footerTip: 'Klik dua kali untuk mengedit pengaki'
  },
  accessibility: { selected: 'Dipilih: ', input: 'Input: ' },
  trace: {
    insert: 'Kandungan disisipkan',
    delete: 'Kandungan dipadam',
    author: 'Pengarang',
    time: 'Tarikh dan masa',
    unknownAuthor: 'Pengarang tidak diketahui'
  },
  validate: {
    required: 'Medan ini diperlukan',
    minLength: 'Panjang minimum ialah {min}',
    maxLength: 'Panjang maksimum ialah {max}',
    pattern: 'Format tidak sah',
    invalidNumber: 'Masukkan nombor yang sah',
    min: 'Nilai minimum ialah {min}',
    max: 'Nilai maksimum ialah {max}',
    integer: 'Masukkan nombor bulat',
    precision: 'Maksimum {precision} tempat perpuluhan dibenarkan',
    minDate: 'Tarikh tidak boleh sebelum {date}',
    maxDate: 'Tarikh tidak boleh selepas {date}',
    minChecked: 'Pilih sekurang-kurangnya {count} item',
    maxChecked: 'Pilih maksimum {count} item'
  }
}
