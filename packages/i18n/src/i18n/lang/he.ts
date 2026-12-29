import { II18nLang } from '../interface'

export const he: II18nLang = {
  contextmenu: {
    global: {
      cut: 'גזור',
      copy: 'העתק',
      paste: 'הדבק',
      selectAll: 'בחר הכל',
      print: 'הדפס'
    },
    control: { delete: 'מחק פקד' },
    hyperlink: { delete: 'מחק קישור', cancel: 'בטל קישור', edit: 'ערוך קישור' },
    image: {
      change: 'שנה תמונה',
      saveAs: 'שמור כתמונה',
      textWrap: 'גלישת טקסט',
      textWrapType: {
        embed: 'בתוך השורה',
        upDown: 'מעל ומתחת',
        surround: 'מסביב',
        floatTop: 'לפני הטקסט',
        floatBottom: 'מאחורי הטקסט'
      }
    },
    table: {
      insertRowCol: 'הוסף שורה/עמודה',
      insertTopRow: 'הוסף שורה אחת מעל',
      insertBottomRow: 'הוסף שורה אחת מתחת',
      insertLeftCol: 'הוסף עמודה אחת משמאל',
      insertRightCol: 'הוסף עמודה אחת מימין',
      deleteRowCol: 'מחק שורה/עמודה',
      deleteRow: 'מחק שורה אחת',
      deleteCol: 'מחק עמודה אחת',
      deleteTable: 'מחק את כל הטבלה',
      mergeCell: 'מזג תאים',
      mergeCancelCell: 'בטל מיזוג תאים',
      autoFitToContent: 'התאם אוטומטית לתוכן',
      autoFitToPage: 'התאם אוטומטית לחלון',
      verticalAlign: 'יישור אנכי',
      verticalAlignTop: 'יישר למעלה',
      verticalAlignMiddle: 'מרכז אנכית',
      verticalAlignBottom: 'יישר למטה',
      border: 'גבולות טבלה',
      borderAll: 'כל הגבולות',
      borderEmpty: 'ללא גבולות',
      borderDash: 'גבולות מקווקווים',
      borderExternal: 'גבולות חיצוניים',
      borderInternal: 'גבולות פנימיים',
      borderTd: 'גבולות תא',
      borderTdTop: 'גבול עליון',
      borderTdRight: 'גבול ימני',
      borderTdBottom: 'גבול תחתון',
      borderTdLeft: 'גבול שמאלי',
      borderTdForward: 'אלכסון יורד',
      borderTdBack: 'אלכסון עולה'
    }
  },
  datePicker: {
    now: 'עכשיו',
    confirm: 'אשר',
    return: 'חזור לתאריך',
    timeSelect: 'בחר שעה',
    weeks: {
      sun: 'א׳',
      mon: 'ב׳',
      tue: 'ג׳',
      wed: 'ד׳',
      thu: 'ה׳',
      fri: 'ו׳',
      sat: 'ש׳'
    },
    year: 'שנה',
    month: 'חודש',
    months: {
      jan: 'ינואר',
      feb: 'פברואר',
      mar: 'מרץ',
      apr: 'אפריל',
      may: 'מאי',
      jun: 'יוני',
      jul: 'יולי',
      aug: 'אוגוסט',
      sep: 'ספטמבר',
      oct: 'אוקטובר',
      nov: 'נובמבר',
      dec: 'דצמבר'
    },
    hour: 'שעה',
    minute: 'דקה',
    second: 'שנייה'
  },
  frame: { header: 'כותרת עליונה', footer: 'כותרת תחתונה' },
  pageBreak: { displayName: 'מעבר עמוד' },
  zone: {
    headerTip: 'לחץ פעמיים לעריכת הכותרת העליונה',
    footerTip: 'לחץ פעמיים לעריכת הכותרת התחתונה'
  },
  accessibility: { selected: 'נבחר: ', input: 'קלט: ' },
  trace: {
    insert: 'תוכן שנוסף',
    delete: 'תוכן שנמחק',
    author: 'מחבר',
    time: 'תאריך ושעה',
    unknownAuthor: 'מחבר לא ידוע'
  },
  validate: {
    required: 'שדה זה הוא חובה',
    minLength: 'האורך המינימלי הוא {min}',
    maxLength: 'האורך המקסימלי הוא {max}',
    pattern: 'התבנית שגויה',
    invalidNumber: 'הזן מספר חוקי',
    min: 'הערך המינימלי הוא {min}',
    max: 'הערך המקסימלי הוא {max}',
    integer: 'הזן מספר שלם',
    precision: 'מותרות עד {precision} ספרות עשרוניות',
    minDate: 'התאריך לא יכול להיות לפני {date}',
    maxDate: 'התאריך לא יכול להיות אחרי {date}',
    minChecked: 'בחר לפחות {count} פריטים',
    maxChecked: 'בחר עד {count} פריטים'
  }
}
