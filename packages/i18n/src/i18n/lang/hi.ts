import { II18nLang } from '../interface'

export const hi: II18nLang = {
  contextmenu: {
    global: {
      cut: 'काटें',
      copy: 'कॉपी करें',
      paste: 'चिपकाएँ',
      selectAll: 'सभी चुनें',
      print: 'प्रिंट करें'
    },
    control: { delete: 'नियंत्रण हटाएँ' },
    hyperlink: {
      delete: 'हाइपरलिंक हटाएँ',
      cancel: 'हाइपरलिंक निकालें',
      edit: 'हाइपरलिंक संपादित करें'
    },
    image: {
      change: 'छवि बदलें',
      saveAs: 'छवि के रूप में सहेजें',
      textWrap: 'पाठ रैपिंग',
      textWrapType: {
        embed: 'इनलाइन',
        upDown: 'ऊपर और नीचे',
        surround: 'चारों ओर',
        floatTop: 'पाठ के सामने',
        floatBottom: 'पाठ के पीछे'
      }
    },
    table: {
      insertRowCol: 'पंक्ति/स्तंभ डालें',
      insertTopRow: 'ऊपर 1 पंक्ति डालें',
      insertBottomRow: 'नीचे 1 पंक्ति डालें',
      insertLeftCol: 'बाईं ओर 1 स्तंभ डालें',
      insertRightCol: 'दाईं ओर 1 स्तंभ डालें',
      deleteRowCol: 'पंक्ति/स्तंभ हटाएँ',
      deleteRow: '1 पंक्ति हटाएँ',
      deleteCol: '1 स्तंभ हटाएँ',
      deleteTable: 'पूरी तालिका हटाएँ',
      mergeCell: 'सेल मिलाएँ',
      mergeCancelCell: 'सेल मिलाना रद्द करें',
      autoFitToContent: 'सामग्री के अनुसार स्वतः समायोजित करें',
      autoFitToPage: 'विंडो के अनुसार स्वतः समायोजित करें',
      verticalAlign: 'ऊर्ध्वाधर संरेखण',
      verticalAlignTop: 'शीर्ष पर संरेखित करें',
      verticalAlignMiddle: 'ऊर्ध्वाधर मध्य में रखें',
      verticalAlignBottom: 'नीचे संरेखित करें',
      border: 'तालिका बॉर्डर',
      borderAll: 'सभी बॉर्डर',
      borderEmpty: 'कोई बॉर्डर नहीं',
      borderDash: 'डैश बॉर्डर',
      borderExternal: 'बाहरी बॉर्डर',
      borderInternal: 'आंतरिक बॉर्डर',
      borderTd: 'सेल बॉर्डर',
      borderTdTop: 'ऊपरी बॉर्डर',
      borderTdRight: 'दायाँ बॉर्डर',
      borderTdBottom: 'निचला बॉर्डर',
      borderTdLeft: 'बायाँ बॉर्डर',
      borderTdForward: 'नीचे की ओर विकर्ण',
      borderTdBack: 'ऊपर की ओर विकर्ण'
    }
  },
  datePicker: {
    now: 'अभी',
    confirm: 'पुष्टि करें',
    return: 'तिथि पर लौटें',
    timeSelect: 'समय चुनें',
    weeks: {
      sun: 'रवि',
      mon: 'सोम',
      tue: 'मंगल',
      wed: 'बुध',
      thu: 'गुरु',
      fri: 'शुक्र',
      sat: 'शनि'
    },
    year: 'वर्ष',
    month: 'माह',
    months: {
      jan: 'जनवरी',
      feb: 'फ़रवरी',
      mar: 'मार्च',
      apr: 'अप्रैल',
      may: 'मई',
      jun: 'जून',
      jul: 'जुलाई',
      aug: 'अगस्त',
      sep: 'सितंबर',
      oct: 'अक्टूबर',
      nov: 'नवंबर',
      dec: 'दिसंबर'
    },
    hour: 'घंटा',
    minute: 'मिनट',
    second: 'सेकंड'
  },
  frame: { header: 'हेडर', footer: 'फ़ुटर' },
  pageBreak: { displayName: 'पृष्ठ विराम' },
  zone: {
    headerTip: 'हेडर संपादित करने के लिए डबल-क्लिक करें',
    footerTip: 'फ़ुटर संपादित करने के लिए डबल-क्लिक करें'
  },
  accessibility: { selected: 'चयनित: ', input: 'इनपुट: ' },
  trace: {
    insert: 'डाली गई सामग्री',
    delete: 'हटाई गई सामग्री',
    author: 'लेखक',
    time: 'दिनांक और समय',
    unknownAuthor: 'अज्ञात लेखक'
  },
  validate: {
    required: 'यह फ़ील्ड आवश्यक है',
    minLength: 'न्यूनतम लंबाई {min} है',
    maxLength: 'अधिकतम लंबाई {max} है',
    pattern: 'प्रारूप गलत है',
    invalidNumber: 'मान्य संख्या दर्ज करें',
    min: 'न्यूनतम मान {min} है',
    max: 'अधिकतम मान {max} है',
    integer: 'पूर्णांक दर्ज करें',
    precision: 'अधिकतम {precision} दशमलव स्थान मान्य हैं',
    minDate: 'तिथि {date} से पहले नहीं हो सकती',
    maxDate: 'तिथि {date} के बाद नहीं हो सकती',
    minChecked: 'कम से कम {count} आइटम चुनें',
    maxChecked: 'अधिकतम {count} आइटम चुनें'
  }
}
