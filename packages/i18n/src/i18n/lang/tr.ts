import { II18nLang } from '../interface'

export const tr: II18nLang = {
  contextmenu: {
    global: {
      cut: 'Kes',
      copy: 'Kopyala',
      paste: 'Yapıştır',
      selectAll: 'Tümünü seç',
      print: 'Yazdır'
    },
    control: { delete: 'Denetimi sil' },
    hyperlink: {
      delete: 'Bağlantıyı sil',
      cancel: 'Bağlantıyı kaldır',
      edit: 'Bağlantıyı düzenle'
    },
    image: {
      change: 'Resmi değiştir',
      saveAs: 'Resim olarak kaydet',
      textWrap: 'Metin kaydırma',
      textWrapType: {
        embed: 'Satır içi',
        upDown: 'Üst ve alt',
        surround: 'Çevreleyen',
        floatTop: 'Metnin önünde',
        floatBottom: 'Metnin arkasında'
      }
    },
    table: {
      insertRowCol: 'Satır/sütun ekle',
      insertTopRow: 'Yukarıya 1 satır ekle',
      insertBottomRow: 'Aşağıya 1 satır ekle',
      insertLeftCol: 'Sola 1 sütun ekle',
      insertRightCol: 'Sağa 1 sütun ekle',
      deleteRowCol: 'Satır/sütun sil',
      deleteRow: '1 satır sil',
      deleteCol: '1 sütun sil',
      deleteTable: 'Tüm tabloyu sil',
      mergeCell: 'Hücreleri birleştir',
      mergeCancelCell: 'Hücre birleştirmesini geri al',
      autoFitToContent: 'İçeriğe göre otomatik sığdır',
      autoFitToPage: 'Pencereye göre otomatik sığdır',
      verticalAlign: 'Dikey hizalama',
      verticalAlignTop: 'Üste hizala',
      verticalAlignMiddle: 'Dikey ortala',
      verticalAlignBottom: 'Alta hizala',
      border: 'Tablo kenarlıkları',
      borderAll: 'Tüm kenarlıklar',
      borderEmpty: 'Kenarlık yok',
      borderDash: 'Kesikli kenarlıklar',
      borderExternal: 'Dış kenarlıklar',
      borderInternal: 'İç kenarlıklar',
      borderTd: 'Hücre kenarlıkları',
      borderTdTop: 'Üst kenarlık',
      borderTdRight: 'Sağ kenarlık',
      borderTdBottom: 'Alt kenarlık',
      borderTdLeft: 'Sol kenarlık',
      borderTdForward: 'Azalan çapraz çizgi',
      borderTdBack: 'Artan çapraz çizgi'
    }
  },
  datePicker: {
    now: 'Şimdi',
    confirm: 'Onayla',
    return: 'Tarihe geri dön',
    timeSelect: 'Saat seç',
    weeks: {
      sun: 'Paz',
      mon: 'Pzt',
      tue: 'Sal',
      wed: 'Çar',
      thu: 'Per',
      fri: 'Cum',
      sat: 'Cmt'
    },
    year: 'Yıl',
    month: 'Ay',
    months: {
      jan: 'Ocak',
      feb: 'Şubat',
      mar: 'Mart',
      apr: 'Nisan',
      may: 'Mayıs',
      jun: 'Haziran',
      jul: 'Temmuz',
      aug: 'Ağustos',
      sep: 'Eylül',
      oct: 'Ekim',
      nov: 'Kasım',
      dec: 'Aralık'
    },
    hour: 'Saat',
    minute: 'Dakika',
    second: 'Saniye'
  },
  frame: { header: 'Üst bilgi', footer: 'Alt bilgi' },
  pageBreak: { displayName: 'Sayfa sonu' },
  zone: {
    headerTip: 'Üst bilgiyi düzenlemek için çift tıklayın',
    footerTip: 'Alt bilgiyi düzenlemek için çift tıklayın'
  },
  accessibility: { selected: 'Seçildi: ', input: 'Giriş: ' },
  trace: {
    insert: 'Eklenen içerik',
    delete: 'Silinen içerik',
    author: 'Yazar',
    time: 'Tarih ve saat',
    unknownAuthor: 'Bilinmeyen yazar'
  },
  validate: {
    required: 'Bu alan zorunludur',
    minLength: 'En az {min} karakter olmalıdır',
    maxLength: 'En fazla {max} karakter olmalıdır',
    pattern: 'Biçim geçersiz',
    invalidNumber: 'Geçerli bir sayı girin',
    min: 'En küçük değer {min}',
    max: 'En büyük değer {max}',
    integer: 'Bir tam sayı girin',
    precision: 'Ondalık basamak sayısı en fazla {precision} olabilir',
    minDate: 'Tarih {date} tarihinden önce olamaz',
    maxDate: 'Tarih {date} tarihinden sonra olamaz',
    minChecked: 'En az {count} öğe seçin',
    maxChecked: 'En fazla {count} öğe seçin'
  }
}
