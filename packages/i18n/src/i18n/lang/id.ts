import { II18nLang } from '../interface'

export const id: II18nLang = {
  contextmenu: {
    global: {
      cut: 'Potong',
      copy: 'Salin',
      paste: 'Tempel',
      selectAll: 'Pilih semua',
      print: 'Cetak'
    },
    control: { delete: 'Hapus kontrol' },
    hyperlink: {
      delete: 'Hapus hyperlink',
      cancel: 'Batalkan hyperlink',
      edit: 'Edit hyperlink'
    },
    image: {
      change: 'Ganti gambar',
      saveAs: 'Simpan sebagai gambar',
      textWrap: 'Pembungkusan teks',
      textWrapType: {
        embed: 'Sebaris',
        upDown: 'Atas dan bawah',
        surround: 'Mengelilingi',
        floatTop: 'Di depan teks',
        floatBottom: 'Di belakang teks'
      }
    },
    table: {
      insertRowCol: 'Sisipkan baris/kolom',
      insertTopRow: 'Sisipkan 1 baris di atas',
      insertBottomRow: 'Sisipkan 1 baris di bawah',
      insertLeftCol: 'Sisipkan 1 kolom di kiri',
      insertRightCol: 'Sisipkan 1 kolom di kanan',
      deleteRowCol: 'Hapus baris/kolom',
      deleteRow: 'Hapus 1 baris',
      deleteCol: 'Hapus 1 kolom',
      deleteTable: 'Hapus seluruh tabel',
      mergeCell: 'Gabungkan sel',
      mergeCancelCell: 'Batalkan penggabungan sel',
      autoFitToContent: 'Sesuaikan otomatis dengan konten',
      autoFitToPage: 'Sesuaikan otomatis dengan jendela',
      verticalAlign: 'Perataan vertikal',
      verticalAlignTop: 'Rata atas',
      verticalAlignMiddle: 'Rata tengah vertikal',
      verticalAlignBottom: 'Rata bawah',
      border: 'Batas tabel',
      borderAll: 'Semua batas',
      borderEmpty: 'Tanpa batas',
      borderDash: 'Batas putus-putus',
      borderExternal: 'Batas luar',
      borderInternal: 'Batas dalam',
      borderTd: 'Batas sel',
      borderTdTop: 'Batas atas',
      borderTdRight: 'Batas kanan',
      borderTdBottom: 'Batas bawah',
      borderTdLeft: 'Batas kiri',
      borderTdForward: 'Diagonal menurun',
      borderTdBack: 'Diagonal menaik'
    }
  },
  datePicker: {
    now: 'Sekarang',
    confirm: 'Konfirmasi',
    return: 'Kembali ke tanggal',
    timeSelect: 'Pilih waktu',
    weeks: {
      sun: 'Min',
      mon: 'Sen',
      tue: 'Sel',
      wed: 'Rab',
      thu: 'Kam',
      fri: 'Jum',
      sat: 'Sab'
    },
    year: 'Tahun',
    month: 'Bulan',
    months: {
      jan: 'Januari',
      feb: 'Februari',
      mar: 'Maret',
      apr: 'April',
      may: 'Mei',
      jun: 'Juni',
      jul: 'Juli',
      aug: 'Agustus',
      sep: 'September',
      oct: 'Oktober',
      nov: 'November',
      dec: 'Desember'
    },
    hour: 'Jam',
    minute: 'Menit',
    second: 'Detik'
  },
  frame: { header: 'Header', footer: 'Footer' },
  pageBreak: { displayName: 'Pemisah halaman' },
  zone: {
    headerTip: 'Klik dua kali untuk mengedit header',
    footerTip: 'Klik dua kali untuk mengedit footer'
  },
  accessibility: { selected: 'Dipilih: ', input: 'Input: ' },
  trace: {
    insert: 'Konten yang disisipkan',
    delete: 'Konten yang dihapus',
    author: 'Penulis',
    time: 'Tanggal dan waktu',
    unknownAuthor: 'Penulis tidak dikenal'
  },
  validate: {
    required: 'Bidang ini wajib diisi',
    minLength: 'Panjang minimum adalah {min}',
    maxLength: 'Panjang maksimum adalah {max}',
    pattern: 'Format tidak valid',
    invalidNumber: 'Masukkan angka yang valid',
    min: 'Nilai minimum adalah {min}',
    max: 'Nilai maksimum adalah {max}',
    integer: 'Masukkan bilangan bulat',
    precision: 'Maksimal {precision} angka desimal diperbolehkan',
    minDate: 'Tanggal tidak boleh sebelum {date}',
    maxDate: 'Tanggal tidak boleh setelah {date}',
    minChecked: 'Pilih setidaknya {count} item',
    maxChecked: 'Pilih maksimal {count} item'
  }
}
