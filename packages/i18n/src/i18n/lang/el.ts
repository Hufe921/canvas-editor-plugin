import { II18nLang } from '../interface'

export const el: II18nLang = {
  contextmenu: {
    global: {
      cut: 'Αποκοπή',
      copy: 'Αντιγραφή',
      paste: 'Επικόλληση',
      selectAll: 'Επιλογή όλων',
      print: 'Εκτύπωση'
    },
    control: { delete: 'Διαγραφή στοιχείου ελέγχου' },
    hyperlink: {
      delete: 'Διαγραφή υπερσύνδεσης',
      cancel: 'Κατάργηση υπερσύνδεσης',
      edit: 'Επεξεργασία υπερσύνδεσης'
    },
    image: {
      change: 'Αλλαγή εικόνας',
      saveAs: 'Αποθήκευση ως εικόνα',
      textWrap: 'Αναδίπλωση κειμένου',
      textWrapType: {
        embed: 'Σε γραμμή',
        upDown: 'Πάνω και κάτω',
        surround: 'Περιμετρικά',
        floatTop: 'Μπροστά από το κείμενο',
        floatBottom: 'Πίσω από το κείμενο'
      }
    },
    table: {
      insertRowCol: 'Εισαγωγή γραμμής/στήλης',
      insertTopRow: 'Εισαγωγή 1 γραμμής πάνω',
      insertBottomRow: 'Εισαγωγή 1 γραμμής κάτω',
      insertLeftCol: 'Εισαγωγή 1 στήλης αριστερά',
      insertRightCol: 'Εισαγωγή 1 στήλης δεξιά',
      deleteRowCol: 'Διαγραφή γραμμής/στήλης',
      deleteRow: 'Διαγραφή 1 γραμμής',
      deleteCol: 'Διαγραφή 1 στήλης',
      deleteTable: 'Διαγραφή ολόκληρου πίνακα',
      mergeCell: 'Συγχώνευση κελιών',
      mergeCancelCell: 'Κατάργηση συγχώνευσης κελιών',
      autoFitToContent: 'Αυτόματη προσαρμογή στο περιεχόμενο',
      autoFitToPage: 'Αυτόματη προσαρμογή στο παράθυρο',
      verticalAlign: 'Κάθετη στοίχιση',
      verticalAlignTop: 'Στοίχιση επάνω',
      verticalAlignMiddle: 'Κέντρο κατακόρυφα',
      verticalAlignBottom: 'Στοίχιση κάτω',
      border: 'Περιγράμματα πίνακα',
      borderAll: 'Όλα τα περιγράμματα',
      borderEmpty: 'Χωρίς περιγράμματα',
      borderDash: 'Διακεκομμένα περιγράμματα',
      borderExternal: 'Εξωτερικά περιγράμματα',
      borderInternal: 'Εσωτερικά περιγράμματα',
      borderTd: 'Περιγράμματα κελιού',
      borderTdTop: 'Επάνω περίγραμμα',
      borderTdRight: 'Δεξί περίγραμμα',
      borderTdBottom: 'Κάτω περίγραμμα',
      borderTdLeft: 'Αριστερό περίγραμμα',
      borderTdForward: 'Φθίνουσα διαγώνιος',
      borderTdBack: 'Ανοδική διαγώνιος'
    }
  },
  datePicker: {
    now: 'Τώρα',
    confirm: 'Επιβεβαίωση',
    return: 'Επιστροφή στην ημερομηνία',
    timeSelect: 'Επιλογή ώρας',
    weeks: {
      sun: 'Κυρ',
      mon: 'Δευ',
      tue: 'Τρί',
      wed: 'Τετ',
      thu: 'Πέμ',
      fri: 'Παρ',
      sat: 'Σάβ'
    },
    year: 'Έτος',
    month: 'Μήνας',
    months: {
      jan: 'Ιανουάριος',
      feb: 'Φεβρουάριος',
      mar: 'Μάρτιος',
      apr: 'Απρίλιος',
      may: 'Μάιος',
      jun: 'Ιούνιος',
      jul: 'Ιούλιος',
      aug: 'Αύγουστος',
      sep: 'Σεπτέμβριος',
      oct: 'Οκτώβριος',
      nov: 'Νοέμβριος',
      dec: 'Δεκέμβριος'
    },
    hour: 'Ώρα',
    minute: 'Λεπτό',
    second: 'Δευτερόλεπτο'
  },
  frame: { header: 'Κεφαλίδα', footer: 'Υποσέλιδο' },
  pageBreak: { displayName: 'Αλλαγή σελίδας' },
  zone: {
    headerTip: 'Διπλό κλικ για επεξεργασία της κεφαλίδας',
    footerTip: 'Διπλό κλικ για επεξεργασία του υποσέλιδου'
  },
  accessibility: { selected: 'Επιλεγμένο: ', input: 'Εισαγωγή: ' },
  trace: {
    insert: 'Εισαγμένο περιεχόμενο',
    delete: 'Διαγραμμένο περιεχόμενο',
    author: 'Συντάκτης',
    time: 'Ημερομηνία και ώρα',
    unknownAuthor: 'Άγνωστος συντάκτης'
  },
  validate: {
    required: 'Το πεδίο είναι υποχρεωτικό',
    minLength: 'Το ελάχιστο μήκος είναι {min}',
    maxLength: 'Το μέγιστο μήκος είναι {max}',
    pattern: 'Η μορφή είναι εσφαλμένη',
    invalidNumber: 'Εισαγάγετε έγκυρο αριθμό',
    min: 'Η ελάχιστη τιμή είναι {min}',
    max: 'Η μέγιστη τιμή είναι {max}',
    integer: 'Εισαγάγετε ακέραιο αριθμό',
    precision: 'Επιτρέπονται έως {precision} δεκαδικά ψηφία',
    minDate: 'Η ημερομηνία δεν μπορεί να είναι πριν από {date}',
    maxDate: 'Η ημερομηνία δεν μπορεί να είναι μετά από {date}',
    minChecked: 'Επιλέξτε τουλάχιστον {count} στοιχεία',
    maxChecked: 'Επιλέξτε το πολύ {count} στοιχεία'
  }
}
