import { II18nLang } from '../interface'

export const zhTW: II18nLang = {
  contextmenu: {
    global: {
      cut: '剪下',
      copy: '複製',
      paste: '貼上',
      selectAll: '全選',
      print: '列印'
    },
    control: { delete: '刪除控制項' },
    hyperlink: {
      delete: '刪除連結',
      cancel: '取消連結',
      edit: '編輯連結'
    },
    image: {
      change: '變更圖片',
      saveAs: '另存為圖片',
      textWrap: '文字環繞',
      textWrapType: {
        embed: '嵌入型',
        upDown: '上下型環繞',
        surround: '四周型環繞',
        floatTop: '浮於文字上方',
        floatBottom: '襯於文字下方'
      }
    },
    table: {
      insertRowCol: '插入列欄',
      insertTopRow: '上方插入 1 列',
      insertBottomRow: '下方插入 1 列',
      insertLeftCol: '左側插入 1 欄',
      insertRightCol: '右側插入 1 欄',
      deleteRowCol: '刪除列欄',
      deleteRow: '刪除 1 列',
      deleteCol: '刪除 1 欄',
      deleteTable: '刪除整個表格',
      mergeCell: '合併儲存格',
      mergeCancelCell: '取消合併',
      autoFitToContent: '根據內容自動調整表格',
      autoFitToPage: '根據視窗自動調整表格',
      verticalAlign: '垂直對齊',
      verticalAlignTop: '頂端對齊',
      verticalAlignMiddle: '垂直置中',
      verticalAlignBottom: '底端對齊',
      border: '表格框線',
      borderAll: '所有框線',
      borderEmpty: '無框線',
      borderDash: '虛框線',
      borderExternal: '外側框線',
      borderInternal: '內側框線',
      borderTd: '儲存格框線',
      borderTdTop: '上框線',
      borderTdRight: '右框線',
      borderTdBottom: '下框線',
      borderTdLeft: '左框線',
      borderTdForward: '正斜線',
      borderTdBack: '反斜線'
    }
  },
  datePicker: {
    now: '此刻',
    confirm: '確定',
    return: '返回日期',
    timeSelect: '時間選擇',
    weeks: {
      sun: '日',
      mon: '一',
      tue: '二',
      wed: '三',
      thu: '四',
      fri: '五',
      sat: '六'
    },
    year: '年',
    month: '月',
    months: {
      jan: '1月',
      feb: '2月',
      mar: '3月',
      apr: '4月',
      may: '5月',
      jun: '6月',
      jul: '7月',
      aug: '8月',
      sep: '9月',
      oct: '10月',
      nov: '11月',
      dec: '12月'
    },
    hour: '時',
    minute: '分',
    second: '秒'
  },
  frame: { header: '頁首', footer: '頁尾' },
  pageBreak: { displayName: '分頁符號' },
  zone: {
    headerTip: '雙擊編輯頁首',
    footerTip: '雙擊編輯頁尾'
  },
  accessibility: { selected: '選取：', input: '輸入：' },
  trace: {
    insert: '新增內容',
    delete: '刪除內容',
    author: '作者',
    time: '時間',
    unknownAuthor: '未知作者'
  },
  validate: {
    required: '此欄位為必填項',
    minLength: '最小長度為 {min}',
    maxLength: '最大長度為 {max}',
    pattern: '格式不正確',
    invalidNumber: '請輸入有效數值',
    min: '最小值為 {min}',
    max: '最大值為 {max}',
    integer: '必須為整數',
    precision: '最多 {precision} 位小數',
    minDate: '日期不能早於 {date}',
    maxDate: '日期不能晚於 {date}',
    minChecked: '至少選擇 {count} 項',
    maxChecked: '最多選擇 {count} 項'
  }
}
