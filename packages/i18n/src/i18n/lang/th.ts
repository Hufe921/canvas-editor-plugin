import { II18nLang } from '../interface'

export const th: II18nLang = {
  contextmenu: {
    global: {
      cut: 'ตัด',
      copy: 'คัดลอก',
      paste: 'วาง',
      selectAll: 'เลือกทั้งหมด',
      print: 'พิมพ์'
    },
    control: { delete: 'ลบตัวควบคุม' },
    hyperlink: {
      delete: 'ลบไฮเปอร์ลิงก์',
      cancel: 'ยกเลิกไฮเปอร์ลิงก์',
      edit: 'แก้ไขไฮเปอร์ลิงก์'
    },
    image: {
      change: 'เปลี่ยนรูปภาพ',
      saveAs: 'บันทึกเป็นรูปภาพ',
      textWrap: 'การจัดข้อความรอบรูปภาพ',
      textWrapType: {
        embed: 'ในบรรทัด',
        upDown: 'ด้านบนและด้านล่าง',
        surround: 'รอบทิศทาง',
        floatTop: 'อยู่หน้าข้อความ',
        floatBottom: 'อยู่หลังข้อความ'
      }
    },
    table: {
      insertRowCol: 'แทรกแถว/คอลัมน์',
      insertTopRow: 'แทรก 1 แถวด้านบน',
      insertBottomRow: 'แทรก 1 แถวด้านล่าง',
      insertLeftCol: 'แทรก 1 คอลัมน์ทางซ้าย',
      insertRightCol: 'แทรก 1 คอลัมน์ทางขวา',
      deleteRowCol: 'ลบแถว/คอลัมน์',
      deleteRow: 'ลบ 1 แถว',
      deleteCol: 'ลบ 1 คอลัมน์',
      deleteTable: 'ลบทั้งตาราง',
      mergeCell: 'ผสานเซลล์',
      mergeCancelCell: 'ยกเลิกการผสานเซลล์',
      autoFitToContent: 'ปรับขนาดอัตโนมัติตามเนื้อหา',
      autoFitToPage: 'ปรับขนาดอัตโนมัติตามหน้าต่าง',
      verticalAlign: 'การจัดแนวตั้ง',
      verticalAlignTop: 'จัดชิดด้านบน',
      verticalAlignMiddle: 'จัดกึ่งกลางแนวตั้ง',
      verticalAlignBottom: 'จัดชิดด้านล่าง',
      border: 'เส้นขอบตาราง',
      borderAll: 'เส้นขอบทั้งหมด',
      borderEmpty: 'ไม่มีเส้นขอบ',
      borderDash: 'เส้นขอบแบบประ',
      borderExternal: 'เส้นขอบภายนอก',
      borderInternal: 'เส้นขอบภายใน',
      borderTd: 'เส้นขอบเซลล์',
      borderTdTop: 'เส้นขอบด้านบน',
      borderTdRight: 'เส้นขอบด้านขวา',
      borderTdBottom: 'เส้นขอบด้านล่าง',
      borderTdLeft: 'เส้นขอบด้านซ้าย',
      borderTdForward: 'เส้นทแยงมุมลง',
      borderTdBack: 'เส้นทแยงมุมขึ้น'
    }
  },
  datePicker: {
    now: 'ตอนนี้',
    confirm: 'ยืนยัน',
    return: 'กลับไปที่วันที่',
    timeSelect: 'เลือกเวลา',
    weeks: {
      sun: 'อา.',
      mon: 'จ.',
      tue: 'อ.',
      wed: 'พ.',
      thu: 'พฤ.',
      fri: 'ศ.',
      sat: 'ส.'
    },
    year: 'ปี',
    month: 'เดือน',
    months: {
      jan: 'มกราคม',
      feb: 'กุมภาพันธ์',
      mar: 'มีนาคม',
      apr: 'เมษายน',
      may: 'พฤษภาคม',
      jun: 'มิถุนายน',
      jul: 'กรกฎาคม',
      aug: 'สิงหาคม',
      sep: 'กันยายน',
      oct: 'ตุลาคม',
      nov: 'พฤศจิกายน',
      dec: 'ธันวาคม'
    },
    hour: 'ชั่วโมง',
    minute: 'นาที',
    second: 'วินาที'
  },
  frame: { header: 'ส่วนหัว', footer: 'ส่วนท้าย' },
  pageBreak: { displayName: 'ตัวแบ่งหน้า' },
  zone: {
    headerTip: 'ดับเบิลคลิกเพื่อแก้ไขส่วนหัว',
    footerTip: 'ดับเบิลคลิกเพื่อแก้ไขส่วนท้าย'
  },
  accessibility: { selected: 'เลือกแล้ว: ', input: 'ข้อมูลนำเข้า: ' },
  trace: {
    insert: 'เนื้อหาที่แทรก',
    delete: 'เนื้อหาที่ลบ',
    author: 'ผู้เขียน',
    time: 'วันที่และเวลา',
    unknownAuthor: 'ผู้เขียนที่ไม่ทราบชื่อ'
  },
  validate: {
    required: 'ฟิลด์นี้จำเป็น',
    minLength: 'ความยาวขั้นต่ำคือ {min}',
    maxLength: 'ความยาวสูงสุดคือ {max}',
    pattern: 'รูปแบบไม่ถูกต้อง',
    invalidNumber: 'โปรดป้อนตัวเลขที่ถูกต้อง',
    min: 'ค่าต่ำสุดคือ {min}',
    max: 'ค่าสูงสุดคือ {max}',
    integer: 'โปรดป้อนจำนวนเต็ม',
    precision: 'อนุญาตตำแหน่งทศนิยมไม่เกิน {precision} ตำแหน่ง',
    minDate: 'วันที่ต้องไม่ก่อน {date}',
    maxDate: 'วันที่ต้องไม่หลัง {date}',
    minChecked: 'เลือกอย่างน้อย {count} รายการ',
    maxChecked: 'เลือกไม่เกิน {count} รายการ'
  }
}
