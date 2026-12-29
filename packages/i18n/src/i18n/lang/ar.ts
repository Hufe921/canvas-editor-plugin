import { II18nLang } from '../interface'

export const ar: II18nLang = {
  contextmenu: {
    global: {
      cut: 'قص',
      copy: 'نسخ',
      paste: 'لصق',
      selectAll: 'تحديد الكل',
      print: 'طباعة'
    },
    control: { delete: 'حذف عنصر التحكم' },
    hyperlink: {
      delete: 'حذف الارتباط',
      cancel: 'إلغاء الارتباط',
      edit: 'تحرير الارتباط'
    },
    image: {
      change: 'تغيير الصورة',
      saveAs: 'حفظ كصورة',
      textWrap: 'التفاف النص',
      textWrapType: {
        embed: 'ضمن السطر',
        upDown: 'أعلى وأسفل',
        surround: 'حول النص',
        floatTop: 'أمام النص',
        floatBottom: 'خلف النص'
      }
    },
    table: {
      insertRowCol: 'إدراج صف/عمود',
      insertTopRow: 'إدراج صف واحد أعلى',
      insertBottomRow: 'إدراج صف واحد أسفل',
      insertLeftCol: 'إدراج عمود واحد يسارًا',
      insertRightCol: 'إدراج عمود واحد يمينًا',
      deleteRowCol: 'حذف صف/عمود',
      deleteRow: 'حذف صف واحد',
      deleteCol: 'حذف عمود واحد',
      deleteTable: 'حذف الجدول بأكمله',
      mergeCell: 'دمج الخلايا',
      mergeCancelCell: 'إلغاء دمج الخلايا',
      autoFitToContent: 'احتواء تلقائي حسب المحتوى',
      autoFitToPage: 'احتواء تلقائي حسب النافذة',
      verticalAlign: 'محاذاة عمودية',
      verticalAlignTop: 'محاذاة إلى الأعلى',
      verticalAlignMiddle: 'توسيط عمودي',
      verticalAlignBottom: 'محاذاة إلى الأسفل',
      border: 'حدود الجدول',
      borderAll: 'كل الحدود',
      borderEmpty: 'بلا حدود',
      borderDash: 'حدود متقطعة',
      borderExternal: 'حدود خارجية',
      borderInternal: 'حدود داخلية',
      borderTd: 'حدود الخلية',
      borderTdTop: 'الحد العلوي',
      borderTdRight: 'الحد الأيمن',
      borderTdBottom: 'الحد السفلي',
      borderTdLeft: 'الحد الأيسر',
      borderTdForward: 'خط قطري تنازلي',
      borderTdBack: 'خط قطري تصاعدي'
    }
  },
  datePicker: {
    now: 'الآن',
    confirm: 'تأكيد',
    return: 'العودة إلى التاريخ',
    timeSelect: 'تحديد الوقت',
    weeks: {
      sun: 'الأحد',
      mon: 'الاثنين',
      tue: 'الثلاثاء',
      wed: 'الأربعاء',
      thu: 'الخميس',
      fri: 'الجمعة',
      sat: 'السبت'
    },
    year: 'السنة',
    month: 'الشهر',
    months: {
      jan: 'يناير',
      feb: 'فبراير',
      mar: 'مارس',
      apr: 'أبريل',
      may: 'مايو',
      jun: 'يونيو',
      jul: 'يوليو',
      aug: 'أغسطس',
      sep: 'سبتمبر',
      oct: 'أكتوبر',
      nov: 'نوفمبر',
      dec: 'ديسمبر'
    },
    hour: 'ساعة',
    minute: 'دقيقة',
    second: 'ثانية'
  },
  frame: { header: 'رأس الصفحة', footer: 'تذييل الصفحة' },
  pageBreak: { displayName: 'فاصل صفحات' },
  zone: {
    headerTip: 'انقر نقرًا مزدوجًا لتحرير رأس الصفحة',
    footerTip: 'انقر نقرًا مزدوجًا لتحرير تذييل الصفحة'
  },
  accessibility: { selected: 'المحدد: ', input: 'الإدخال: ' },
  trace: {
    insert: 'المحتوى المدرج',
    delete: 'المحتوى المحذوف',
    author: 'المؤلف',
    time: 'التاريخ والوقت',
    unknownAuthor: 'مؤلف غير معروف'
  },
  validate: {
    required: 'هذا الحقل مطلوب',
    minLength: 'الحد الأدنى للطول هو {min}',
    maxLength: 'الحد الأقصى للطول هو {max}',
    pattern: 'التنسيق غير صحيح',
    invalidNumber: 'يرجى إدخال رقم صالح',
    min: 'الحد الأدنى للقيمة هو {min}',
    max: 'الحد الأقصى للقيمة هو {max}',
    integer: 'يرجى إدخال عدد صحيح',
    precision: 'يُسمح بحد أقصى {precision} منازل عشرية',
    minDate: 'لا يمكن أن يكون التاريخ قبل {date}',
    maxDate: 'لا يمكن أن يكون التاريخ بعد {date}',
    minChecked: 'حدد {count} عناصر على الأقل',
    maxChecked: 'حدد {count} عناصر كحد أقصى'
  }
}
