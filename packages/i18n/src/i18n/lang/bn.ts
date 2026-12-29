import { II18nLang } from '../interface'

export const bn: II18nLang = {
  contextmenu: {
    global: {
      cut: 'কাটুন',
      copy: 'কপি করুন',
      paste: 'পেস্ট করুন',
      selectAll: 'সব নির্বাচন করুন',
      print: 'প্রিন্ট করুন'
    },
    control: { delete: 'কন্ট্রোল মুছুন' },
    hyperlink: {
      delete: 'হাইপারলিঙ্ক মুছুন',
      cancel: 'হাইপারলিঙ্ক বাতিল করুন',
      edit: 'হাইপারলিঙ্ক সম্পাদনা করুন'
    },
    image: {
      change: 'ছবি পরিবর্তন করুন',
      saveAs: 'ছবি হিসেবে সংরক্ষণ করুন',
      textWrap: 'টেক্সট মোড়ানো',
      textWrapType: {
        embed: 'ইনলাইন',
        upDown: 'উপরে ও নিচে',
        surround: 'চারপাশে',
        floatTop: 'লেখার সামনে',
        floatBottom: 'লেখার পেছনে'
      }
    },
    table: {
      insertRowCol: 'সারি/কলাম ঢোকান',
      insertTopRow: 'উপরে 1টি সারি ঢোকান',
      insertBottomRow: 'নিচে 1টি সারি ঢোকান',
      insertLeftCol: 'বামে 1টি কলাম ঢোকান',
      insertRightCol: 'ডানে 1টি কলাম ঢোকান',
      deleteRowCol: 'সারি/কলাম মুছুন',
      deleteRow: '1টি সারি মুছুন',
      deleteCol: '1টি কলাম মুছুন',
      deleteTable: 'পুরো টেবিল মুছুন',
      mergeCell: 'সেল একত্রিত করুন',
      mergeCancelCell: 'সেল একত্রিতকরণ বাতিল করুন',
      autoFitToContent: 'বিষয়বস্তু অনুযায়ী স্বয়ংক্রিয়ভাবে সামঞ্জস্য করুন',
      autoFitToPage: 'উইন্ডো অনুযায়ী স্বয়ংক্রিয়ভাবে সামঞ্জস্য করুন',
      verticalAlign: 'উল্লম্ব প্রান্তিকরণ',
      verticalAlignTop: 'উপরে সারিবদ্ধ করুন',
      verticalAlignMiddle: 'উল্লম্বভাবে মাঝখানে রাখুন',
      verticalAlignBottom: 'নিচে সারিবদ্ধ করুন',
      border: 'টেবিলের বর্ডার',
      borderAll: 'সব বর্ডার',
      borderEmpty: 'বর্ডার নেই',
      borderDash: 'ড্যাশ বর্ডার',
      borderExternal: 'বাইরের বর্ডার',
      borderInternal: 'ভেতরের বর্ডার',
      borderTd: 'সেলের বর্ডার',
      borderTdTop: 'উপরের বর্ডার',
      borderTdRight: 'ডানের বর্ডার',
      borderTdBottom: 'নিচের বর্ডার',
      borderTdLeft: 'বামের বর্ডার',
      borderTdForward: 'নিম্নগামী কর্ণ',
      borderTdBack: 'ঊর্ধ্বগামী কর্ণ'
    }
  },
  datePicker: {
    now: 'এখন',
    confirm: 'নিশ্চিত করুন',
    return: 'তারিখে ফিরে যান',
    timeSelect: 'সময় নির্বাচন করুন',
    weeks: {
      sun: 'রবি',
      mon: 'সোম',
      tue: 'মঙ্গল',
      wed: 'বুধ',
      thu: 'বৃহস্পতি',
      fri: 'শুক্র',
      sat: 'শনি'
    },
    year: 'বছর',
    month: 'মাস',
    months: {
      jan: 'জানুয়ারি',
      feb: 'ফেব্রুয়ারি',
      mar: 'মার্চ',
      apr: 'এপ্রিল',
      may: 'মে',
      jun: 'জুন',
      jul: 'জুলাই',
      aug: 'আগস্ট',
      sep: 'সেপ্টেম্বর',
      oct: 'অক্টোবর',
      nov: 'নভেম্বর',
      dec: 'ডিসেম্বর'
    },
    hour: 'ঘণ্টা',
    minute: 'মিনিট',
    second: 'সেকেন্ড'
  },
  frame: { header: 'হেডার', footer: 'ফুটার' },
  pageBreak: { displayName: 'পৃষ্ঠা বিরতি' },
  zone: {
    headerTip: 'হেডার সম্পাদনা করতে ডবল-ক্লিক করুন',
    footerTip: 'ফুটার সম্পাদনা করতে ডবল-ক্লিক করুন'
  },
  accessibility: { selected: 'নির্বাচিত: ', input: 'ইনপুট: ' },
  trace: {
    insert: 'যুক্ত করা বিষয়বস্তু',
    delete: 'মুছে ফেলা বিষয়বস্তু',
    author: 'লেখক',
    time: 'তারিখ ও সময়',
    unknownAuthor: 'অজানা লেখক'
  },
  validate: {
    required: 'এই ঘরটি আবশ্যক',
    minLength: 'ন্যূনতম দৈর্ঘ্য {min}',
    maxLength: 'সর্বাধিক দৈর্ঘ্য {max}',
    pattern: 'বিন্যাস সঠিক নয়',
    invalidNumber: 'একটি বৈধ সংখ্যা লিখুন',
    min: 'ন্যূনতম মান {min}',
    max: 'সর্বাধিক মান {max}',
    integer: 'একটি পূর্ণসংখ্যা লিখুন',
    precision: 'দশমিকের পরে সর্বাধিক {precision} ঘর অনুমোদিত',
    minDate: 'তারিখ {date}-এর আগে হতে পারবে না',
    maxDate: 'তারিখ {date}-এর পরে হতে পারবে না',
    minChecked: 'অন্তত {count}টি আইটেম নির্বাচন করুন',
    maxChecked: 'সর্বাধিক {count}টি আইটেম নির্বাচন করুন'
  }
}
