import { II18nLang } from '../interface'

export const ja: II18nLang = {
  contextmenu: {
    global: {
      cut: '切り取り',
      copy: 'コピー',
      paste: '貼り付け',
      selectAll: 'すべて選択',
      print: '印刷'
    },
    control: { delete: 'コントロールを削除' },
    hyperlink: {
      delete: 'リンクを削除',
      cancel: 'リンクを解除',
      edit: 'リンクを編集'
    },
    image: {
      change: '画像を変更',
      saveAs: '画像として保存',
      textWrap: '文字列の折り返し',
      textWrapType: {
        embed: '行内',
        upDown: '上下',
        surround: '四角',
        floatTop: '前面',
        floatBottom: '背面'
      }
    },
    table: {
      insertRowCol: '行・列を挿入',
      insertTopRow: '上に 1 行を挿入',
      insertBottomRow: '下に 1 行を挿入',
      insertLeftCol: '左に 1 列を挿入',
      insertRightCol: '右に 1 列を挿入',
      deleteRowCol: '行・列を削除',
      deleteRow: '1 行を削除',
      deleteCol: '1 列を削除',
      deleteTable: '表全体を削除',
      mergeCell: 'セルを結合',
      mergeCancelCell: 'セルの結合を解除',
      autoFitToContent: '内容に合わせて自動調整',
      autoFitToPage: 'ウィンドウに合わせて自動調整',
      verticalAlign: '垂直方向の配置',
      verticalAlignTop: '上揃え',
      verticalAlignMiddle: '中央揃え',
      verticalAlignBottom: '下揃え',
      border: '表の罫線',
      borderAll: 'すべての罫線',
      borderEmpty: '罫線なし',
      borderDash: '破線',
      borderExternal: '外側の罫線',
      borderInternal: '内側の罫線',
      borderTd: 'セルの罫線',
      borderTdTop: '上罫線',
      borderTdRight: '右罫線',
      borderTdBottom: '下罫線',
      borderTdLeft: '左罫線',
      borderTdForward: '右下がり斜線',
      borderTdBack: '右上がり斜線'
    }
  },
  datePicker: {
    now: '現在',
    confirm: '確定',
    return: '日付に戻る',
    timeSelect: '時刻選択',
    weeks: {
      sun: '日',
      mon: '月',
      tue: '火',
      wed: '水',
      thu: '木',
      fri: '金',
      sat: '土'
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
  frame: { header: 'ヘッダー', footer: 'フッター' },
  pageBreak: { displayName: '改ページ' },
  zone: {
    headerTip: 'ダブルクリックしてヘッダーを編集',
    footerTip: 'ダブルクリックしてフッターを編集'
  },
  accessibility: { selected: '選択：', input: '入力：' },
  trace: {
    insert: '挿入された内容',
    delete: '削除された内容',
    author: '作成者',
    time: '日時',
    unknownAuthor: '不明な作成者'
  },
  validate: {
    required: 'この項目は必須です',
    minLength: '最小文字数は {min} です',
    maxLength: '最大文字数は {max} です',
    pattern: '形式が正しくありません',
    invalidNumber: '有効な数値を入力してください',
    min: '最小値は {min} です',
    max: '最大値は {max} です',
    integer: '整数を入力してください',
    precision: '小数点以下は最大 {precision} 桁です',
    minDate: '日付は {date} 以降にしてください',
    maxDate: '日付は {date} 以前にしてください',
    minChecked: '少なくとも {count} 項目を選択してください',
    maxChecked: '最大 {count} 項目まで選択できます'
  }
}
