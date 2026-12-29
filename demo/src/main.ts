import './index.scss'
import Editor, { ElementType } from '@hufe921/canvas-editor'
import barcode1dPlugin from '@hufe921/canvas-editor-plugin-barcode1d'
import barcode2dPlugin from '@hufe921/canvas-editor-plugin-barcode2d'
import casePlugin from '@hufe921/canvas-editor-plugin-case'
import chartPlugin from '@hufe921/canvas-editor-plugin-chart'
import codeblockPlugin from '@hufe921/canvas-editor-plugin-codeblock'
import commentPlugin from '@hufe921/canvas-editor-plugin-comment'
import diagramPlugin from '@hufe921/canvas-editor-plugin-diagram'
import docxPlugin from '@hufe921/canvas-editor-plugin-docx'
import excelPlugin from '@hufe921/canvas-editor-plugin-excel'
import findReplacePlugin from '@hufe921/canvas-editor-plugin-find-replace'
import floatingToolbarPlugin from '@hufe921/canvas-editor-plugin-floating-toolbar'
import formulaPlugin from '@hufe921/canvas-editor-plugin-formula'
import i18nPlugin from '@hufe921/canvas-editor-plugin-i18n'
import { ar } from '@hufe921/canvas-editor-plugin-i18n/locales/ar'
import { bn } from '@hufe921/canvas-editor-plugin-i18n/locales/bn'
import { cs } from '@hufe921/canvas-editor-plugin-i18n/locales/cs'
import { da } from '@hufe921/canvas-editor-plugin-i18n/locales/da'
import { de } from '@hufe921/canvas-editor-plugin-i18n/locales/de'
import { el } from '@hufe921/canvas-editor-plugin-i18n/locales/el'
import { es } from '@hufe921/canvas-editor-plugin-i18n/locales/es'
import { fi } from '@hufe921/canvas-editor-plugin-i18n/locales/fi'
import { fr } from '@hufe921/canvas-editor-plugin-i18n/locales/fr'
import { he } from '@hufe921/canvas-editor-plugin-i18n/locales/he'
import { hi } from '@hufe921/canvas-editor-plugin-i18n/locales/hi'
import { hu } from '@hufe921/canvas-editor-plugin-i18n/locales/hu'
import { id } from '@hufe921/canvas-editor-plugin-i18n/locales/id'
import { it } from '@hufe921/canvas-editor-plugin-i18n/locales/it'
import { ja } from '@hufe921/canvas-editor-plugin-i18n/locales/ja'
import { ko } from '@hufe921/canvas-editor-plugin-i18n/locales/ko'
import { ms } from '@hufe921/canvas-editor-plugin-i18n/locales/ms'
import { nb } from '@hufe921/canvas-editor-plugin-i18n/locales/nb'
import { nl } from '@hufe921/canvas-editor-plugin-i18n/locales/nl'
import { pl } from '@hufe921/canvas-editor-plugin-i18n/locales/pl'
import { pt } from '@hufe921/canvas-editor-plugin-i18n/locales/pt'
import { ptBR } from '@hufe921/canvas-editor-plugin-i18n/locales/ptBR'
import { ru } from '@hufe921/canvas-editor-plugin-i18n/locales/ru'
import { sk } from '@hufe921/canvas-editor-plugin-i18n/locales/sk'
import { sv } from '@hufe921/canvas-editor-plugin-i18n/locales/sv'
import { th } from '@hufe921/canvas-editor-plugin-i18n/locales/th'
import { tr } from '@hufe921/canvas-editor-plugin-i18n/locales/tr'
import { uk } from '@hufe921/canvas-editor-plugin-i18n/locales/uk'
import { vi } from '@hufe921/canvas-editor-plugin-i18n/locales/vi'
import { zhTW } from '@hufe921/canvas-editor-plugin-i18n/locales/zhTW'
import markdownPlugin from '@hufe921/canvas-editor-plugin-markdown'
import menstrualHistoryPlugin from '@hufe921/canvas-editor-plugin-menstrual-history'
import mentionPlugin from '@hufe921/canvas-editor-plugin-mention'
import ofdPlugin, { prefetchOfdFonts } from '@hufe921/canvas-editor-plugin-ofd'
import sealPlugin from '@hufe921/canvas-editor-plugin-seal'
import signaturePlugin from '@hufe921/canvas-editor-plugin-signature'
import snakePlugin from '@hufe921/canvas-editor-plugin-snake'
import typingPlugin from '@hufe921/canvas-editor-plugin-typing'
import specialCharactersPlugin from '@hufe921/canvas-editor-plugin-special-characters'
import spellcheckPlugin from '@hufe921/canvas-editor-plugin-spellcheck'
import suggestionPlugin from '@hufe921/canvas-editor-plugin-suggestion'
import temperatureChartPlugin from '@hufe921/canvas-editor-plugin-temperature-chart'
// 以下包的命令类型增强声明未从入口 re-export，需显式引入对应声明文件
import type {} from '@hufe921/canvas-editor-plugin-docx/dist/src/docx/importDocx'
import type {} from '@hufe921/canvas-editor-plugin-docx/dist/src/docx/exportDocx'
import type {} from '@hufe921/canvas-editor-plugin-ofd/dist/src/ofd/importOfd'
import type {} from '@hufe921/canvas-editor-plugin-ofd/dist/src/ofd/exportOfd'
import type {} from '@hufe921/canvas-editor-plugin-excel/dist/src/excel/importExcel'
import type {} from '@hufe921/canvas-editor-plugin-markdown/dist/src/markdown/exportMarkdown'

const localeList = [
  { value: 'zhCN', label: '简体中文' },
  { value: 'en', label: 'English' },
  { value: 'zhTW', label: '繁體中文' },
  { value: 'ja', label: '日本語' },
  { value: 'ko', label: '한국어' },
  { value: 'fr', label: 'Français' },
  { value: 'de', label: 'Deutsch' },
  { value: 'es', label: 'Español' },
  { value: 'ru', label: 'Русский' },
  { value: 'pt', label: 'Português' },
  { value: 'ptBR', label: 'Português (Brasil)' },
  { value: 'it', label: 'Italiano' },
  { value: 'nl', label: 'Nederlands' },
  { value: 'pl', label: 'Polski' },
  { value: 'tr', label: 'Türkçe' },
  { value: 'ar', label: 'العربية' },
  { value: 'he', label: 'עברית' },
  { value: 'hi', label: 'हिन्दी' },
  { value: 'bn', label: 'বাংলা' },
  { value: 'id', label: 'Bahasa Indonesia' },
  { value: 'ms', label: 'Bahasa Melayu' },
  { value: 'vi', label: 'Tiếng Việt' },
  { value: 'th', label: 'ไทย' },
  { value: 'uk', label: 'Українська' },
  { value: 'cs', label: 'Čeština' },
  { value: 'sk', label: 'Slovenčina' },
  { value: 'sv', label: 'Svenska' },
  { value: 'da', label: 'Dansk' },
  { value: 'fi', label: 'Suomi' },
  { value: 'nb', label: 'Norsk bokmål' },
  { value: 'el', label: 'Ελληνικά' },
  { value: 'hu', label: 'Magyar' }
]

const container = document.querySelector<HTMLDivElement>('#editor')!
const instance = new Editor(
  container,
  {
    main: [
      {
        value:
          'canvas-editor 插件演示文档。\n' +
          '本文档预置了 canvas-editor-plugin 的全部插件，可通过左侧操作面板体验各插件功能。\n' +
          '选中一段文本后会弹出浮动工具栏，也可以右键添加批注，批注卡片显示在页面右侧。\n' +
          '输入 @ 可以唤起提及候选浮层，例如 @张三，点击已插入的提及标签会触发回调。\n' +
          '按下 Ctrl/Cmd + F 或点击左侧的“查找替换”按钮，可以查找并替换文档内容。\n' +
          'This is a demostration of the speling check plugin, click a misspelledd word to see sugestions.'
      }
    ]
  },
  {
    spellcheck: {
      disabled: false,
      color: '#f54a45'
    }
  }
)
const command = instance.command

// 注册全部插件
instance.use(barcode1dPlugin)
instance.use(barcode2dPlugin)
instance.use(casePlugin)
instance.use(chartPlugin)
instance.use(codeblockPlugin)
instance.use(commentPlugin, {
  user: 'demo',
  onAdd: comment => {
    console.log('add comment', comment)
  },
  onRemove: id => {
    console.log('remove comment', id)
  }
})
instance.use(diagramPlugin)
instance.use(docxPlugin)
instance.use(excelPlugin)
instance.use(findReplacePlugin)
instance.use(floatingToolbarPlugin)
instance.use(formulaPlugin)
instance.use(i18nPlugin, {
  langMap: {
    zhTW,
    ja,
    ko,
    fr,
    de,
    es,
    ru,
    pt,
    ptBR,
    it,
    nl,
    pl,
    tr,
    ar,
    he,
    hi,
    bn,
    id,
    ms,
    vi,
    th,
    uk,
    cs,
    sk,
    sv,
    da,
    fi,
    nb,
    el,
    hu
  }
})
instance.use(markdownPlugin)
instance.use(menstrualHistoryPlugin)
instance.use(mentionPlugin, {
  dataList: [
    { id: '1', name: '张三' },
    { id: '2', name: '李四' },
    { id: '3', name: '王五' },
    { id: '4', name: '赵六' },
    { id: '5', name: 'Alice' },
    { id: '6', name: 'Bob' }
  ],
  onSelect: item => {
    console.log('mention select:', item)
  },
  onClick: element => {
    console.log('mention click:', element)
  }
})
instance.use(ofdPlugin)
instance.use(sealPlugin)
// OFD 导出字体按需懒加载（首屏零请求）；页面 load 完成且延迟 3 秒后
// 再后台预取，避免与首屏资源竞争带宽，同时消除首次导出的下载等待
window.addEventListener('load', () => {
  window.setTimeout(() => {
    // 后台预取失败不影响功能（导出时会再次尝试下载）
    prefetchOfdFonts('/canvas-editor-plugin-demo/fonts/').catch(() => undefined)
  }, 3000)
})
instance.use(signaturePlugin)
instance.use(snakePlugin, {
  onGameOver: result => {
    console.log('snake game over:', result)
  }
})
instance.use(typingPlugin, {
  // 题目由外部传入：5 关由短到长，中英文混合
  passages: [
    '千里之行，始于足下。',
    'Well begun is half done.',
    '不积跬步，无以至千里；不积小流，无以成江海。',
    'Actions speak louder than words.',
    'The quick brown fox jumps over the lazy dog.'
  ],
  onFinished: result => {
    console.log('typing finished:', result)
  }
})
instance.use(specialCharactersPlugin)
instance.use(spellcheckPlugin, {
  suggestionCount: 5,
  ignoreWords: ['canvas-editor']
})
instance.use(temperatureChartPlugin)
instance.use(suggestionPlugin, {
  dataList: [
    { id: '1', name: '患者男性，否认药物过敏史' },
    { id: '2', name: '患者女性，既往体健，无高血压、糖尿病等慢性病史' },
    { id: '3', name: '神志清楚，精神可，查体合作' },
    { id: '4', name: '心肺听诊未闻及明显异常' },
    { id: '5', name: '腹部平软，无压痛及反跳痛' },
    { id: '6', name: '双侧瞳孔等大等圆，对光反射灵敏' },
    { id: '7', name: '建议完善血常规、尿常规、生化全套检查' },
    { id: '8', name: '嘱患者清淡饮食，注意休息，不适随诊' }
  ],
  onSelect: item => {
    console.log('suggestion select:', item)
  }
})

// 编辑器界面语言：内置中文、英文 + i18n 插件扩展语言包
const localeSelect =
  document.querySelector<HTMLSelectElement>('#locale-selector')!
for (const locale of localeList) {
  const option = document.createElement('option')
  option.value = locale.value
  option.textContent = locale.label
  localeSelect.append(option)
}
localeSelect.value = command.getLocale()
localeSelect.onchange = () => {
  command.executeSetLocale(localeSelect.value)
}

// 月经史图片固定的显示高度
const MENSTRUAL_HISTORY_DISPLAY_HEIGHT = 30

// DOCX / Excel 导入的隐藏文件选择框
const docxFileInput = document.querySelector<HTMLInputElement>('#file-docx')!
docxFileInput.onchange = () => {
  const file = docxFileInput.files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = event => {
    const buffer = event.target?.result
    if (buffer instanceof ArrayBuffer) {
      command.executeImportDocx({
        arrayBuffer: buffer
      })
    }
    docxFileInput.value = ''
  }
  reader.readAsArrayBuffer(file)
}

const excelFileInput = document.querySelector<HTMLInputElement>('#file-excel')!
excelFileInput.onchange = () => {
  const file = excelFileInput.files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = event => {
    const buffer = event.target?.result
    if (buffer instanceof ArrayBuffer) {
      command.executeImportExcel({
        arrayBuffer: buffer
      })
    }
    excelFileInput.value = ''
  }
  reader.readAsArrayBuffer(file)
}

// OFD 导入（.ofd 文件，导出嵌入字体使用 demo 部署的 Noto 字体）
const ofdFileInput = document.querySelector<HTMLInputElement>('#file-ofd')!
ofdFileInput.onchange = () => {
  const file = ofdFileInput.files?.[0]
  if (!file) return
  file.arrayBuffer().then(buffer => {
    command.executeImportOfd({
      arrayBuffer: buffer
    })
    ofdFileInput.value = ''
  })
}

// 极简 stroke 风格内联 SVG 图标（16px）
function icon(paths: string): string {
  return `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`
}

interface IToolbarButton {
  label: string
  // 侧边栏按钮左侧的图标
  icon: string
  // 悬停提示（title），说明该操作的作用
  tip: string
  // 点击后的 toast 反馈文案
  toast: string
  onClick: () => void
}

interface IToolbarGroup {
  name: string
  buttons: IToolbarButton[]
}

// 侧边栏操作分组配置
const toolbarGroups: IToolbarGroup[] = [
  {
    name: '插入',
    buttons: [
      {
        label: '条形码 1D',
        icon: icon(
          '<path d="M2 3.5v9M4.8 3.5v9M6.6 3.5v9M9.4 3.5v9M11.2 3.5v9M14 3.5v9"/>'
        ),
        tip: '在光标处插入一维条形码',
        toast: '已插入一维条形码',
        onClick: () => {
          command.executeInsertBarcode1D('123456789', 200, 100, {
            format: 'CODE128',
            lineColor: '#000000',
            background: '#ffffff'
          })
        }
      },
      {
        label: '条形码 2D',
        icon: icon(
          '<rect x="2" y="2" width="4.5" height="4.5" rx="0.5"/>' +
            '<rect x="9.5" y="2" width="4.5" height="4.5" rx="0.5"/>' +
            '<rect x="2" y="9.5" width="4.5" height="4.5" rx="0.5"/>' +
            '<path d="M9.5 9.5h1.8v1.8H9.5zM13 9.5h1M9.5 13h1.2M12.7 12.2H14V14"/>'
        ),
        tip: '在光标处插入二维码',
        toast: '已插入二维码',
        onClick: () => {
          command.executeInsertBarcode2D(
            'https://hufe.club/canvas-editor',
            200,
            200
          )
        }
      },
      {
        label: '代码块',
        icon: icon('<path d="M5.5 4.5L2 8l3.5 3.5M10.5 4.5L14 8l-3.5 3.5"/>'),
        tip: '插入一段带高亮的代码块',
        toast: '已插入代码块',
        onClick: () => {
          command.executeInsertCodeblock(`function hello() {
  console.log('Hello World')
}`)
        }
      },
      {
        label: '流程图',
        icon: icon(
          '<rect x="6" y="1.5" width="4" height="3.2" rx="1"/>' +
            '<rect x="1.5" y="11.3" width="4" height="3.2" rx="1"/>' +
            '<rect x="10.5" y="11.3" width="4" height="3.2" rx="1"/>' +
            '<path d="M8 4.7V8M8 8H3.5v3.3M8 8h4.5v3.3"/>'
        ),
        tip: '打开图表编辑器绘制流程图',
        toast: '已打开图表编辑器，绘制完成后自动插入',
        onClick: () => {
          command.executeLoadDiagram({
            data: `graph TD
  A[开始] --> B{判断}
  B -->|条件1| C[处理1]
  B -->|条件2| D[处理2]`,
            onDestroy: message => {
              console.log('图表编辑器关闭', message)
              if (!message || !message.data) return
              const { bounds } = message
              command.executeInsertElementList([
                {
                  type: ElementType.IMAGE,
                  width: bounds.width,
                  height: bounds.height,
                  value: message.data
                }
              ])
            }
          })
        }
      },
      {
        label: '图表',
        icon: icon(
          '<path d="M2.5 13.5h11M4.5 13.5V8M8 13.5V4.5M11.5 13.5V6.5"/>'
        ),
        tip: '打开图表弹窗，配置柱状图/折线图/饼图后以图片插入',
        toast: '已打开图表弹窗',
        onClick: () => {
          command.executeChart()
        }
      },
      {
        label: '公式',
        icon: icon('<path d="M13 3H4l5 5-5 5h9"/>'),
        tip: '插入 LaTeX 公式（KaTeX 渲染）',
        toast: '已插入公式',
        onClick: () => {
          command.executeInsertFormula(
            'x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}'
          )
        }
      },
      {
        label: '月经史',
        icon: icon(
          '<rect x="2" y="3" width="12" height="11" rx="2"/>' +
            '<path d="M2 7h12M5.5 1.5v3M10.5 1.5v3M5.5 10v2M8 10v2M10.5 10v2"/>'
        ),
        tip: '打开月经史表单，确认后以图文形式插入',
        toast: '已打开月经史编辑弹窗',
        onClick: () => {
          command.executeLoadMenstrualHistory({
            data: {
              menarcheAge: '14',
              menstrualDuration: '5-7',
              menstrualCycle: '28-30',
              lastMenstrualPeriod: '2026-08-01'
            },
            onConfirm: result => {
              console.log('确认的月经史数据:', result)
              const { svg, width, height } = result
              // 根据固定高度等比例计算宽度
              const displayWidth = Math.round(
                (width / height) * MENSTRUAL_HISTORY_DISPLAY_HEIGHT
              )
              command.executeInsertElementList([
                {
                  type: ElementType.IMAGE,
                  width: displayWidth,
                  height: MENSTRUAL_HISTORY_DISPLAY_HEIGHT,
                  value: svg
                }
              ])
            },
            onCancel: () => {
              console.log('用户取消了操作')
            }
          })
        }
      },
      {
        label: '体温单',
        icon: icon(
          '<path d="M4.2 2.5v7"/>' +
            '<circle cx="4.2" cy="11.6" r="1.9"/>' +
            '<path d="M4.2 9.7v1.9"/>' +
            '<path d="M8.2 10.5l1.6-2.4 1.6 3 1.7-4.6 1.4 3.4"/>'
        ),
        tip: '打开体温单编辑器，按护理规范绘制体温脉搏曲线后以图片插入',
        toast: '已打开体温单编辑器，双击已插入的体温单可再次编辑',
        onClick: () => {
          command.executeTemperatureChart()
        }
      },
      {
        label: '特殊字符',
        icon: icon(
          '<path d="M4 13.5h2.8v-1.6C4.9 10.4 3.8 9 3.8 7.2A4.2 4.2 0 0 1 8 3a4.2 4.2 0 0 1 4.2 4.2c0 1.8-1.1 3.2-3 4.7v1.6H12"/>'
        ),
        tip: '打开特殊字符选择面板',
        toast: '已打开特殊字符面板，点击字符即可插入',
        onClick: () => {
          command.executeOpenSpecialCharactersDialog({
            characters: [
              {
                name: '数学符号',
                characters: [
                  { char: '±', name: '加减号' },
                  { char: '×', name: '乘号' },
                  { char: '÷', name: '除号' },
                  { char: '∞', name: '无穷' },
                  { char: '∑', name: '求和' },
                  { char: '∏', name: '求积' }
                ]
              },
              {
                name: '货币符号',
                characters: [
                  { char: '$', name: '美元' },
                  { char: '€', name: '欧元' },
                  { char: '£', name: '英镑' },
                  { char: '¥', name: '人民币' },
                  { char: '₩', name: '韩元' },
                  { char: '₽', name: '卢布' }
                ]
              }
            ],
            onSelect: char => {
              console.log('选中了字符:', char)
            }
          })
        }
      },
      {
        label: '签名',
        icon: icon(
          '<path d="M2.5 13.5l.9-3.2 7.6-7.6a1.5 1.5 0 0 1 2.3 2.3l-7.6 7.6-3.2.9z"/>'
        ),
        tip: '打开手写签名画板',
        toast: '已打开签名画板，手写后点确认插入',
        onClick: () => {
          command.executeSignature({
            width: 390,
            height: 180,
            exportType: 'svg'
          })
        }
      },
      {
        label: '盖章',
        icon: icon(
          '<circle cx="8" cy="8" r="6.2"/>' +
            '<path d="M8 4.8l.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2L5.1 7l2-.3z"/>'
        ),
        tip: '生成或上传印章，支持点击落章与骑缝章',
        toast: '已打开盖章面板',
        onClick: () => {
          command.executeSeal()
        }
      }
    ]
  },
  {
    name: '导入导出',
    buttons: [
      {
        label: '导出 DOCX',
        icon: icon('<path d="M8 2.5V10M4.8 6.8L8 10l3.2-3.2M2.5 13.5h11"/>'),
        tip: '将当前文档导出为 Word 文件',
        toast: '已导出 canvas-editor.docx',
        onClick: () => {
          command.executeExportDocx({
            fileName: 'canvas-editor'
          })
        }
      },
      {
        label: '导入 DOCX',
        icon: icon('<path d="M8 10V2.5M4.8 5.7L8 2.5l3.2 3.2M2.5 13.5h11"/>'),
        tip: '选择 .docx 文件导入为文档内容',
        toast: '请选择 .docx 文件',
        onClick: () => {
          docxFileInput.click()
        }
      },
      {
        label: '导出 OFD',
        icon: icon(
          '<path d="M3 2.5h7.5L13 5v8.5H3zM10.5 2.5V5H13M5.5 8h5M5.5 10.5h5"/>'
        ),
        tip: '将当前文档导出为 OFD 版式文件（GB/T 33190，嵌入字体）',
        toast: '已导出 canvas-editor.ofd',
        onClick: () => {
          command.executeExportOfd({
            fileName: 'canvas-editor',
            fontBaseUrl: '/canvas-editor-plugin-demo/fonts/'
          })
        }
      },
      {
        label: '导入 OFD',
        icon: icon(
          '<path d="M3 2.5h7.5L13 5v8.5H3zM10.5 2.5V5H13M5.5 8.5l1.6 1.6L10.5 6.7"/>'
        ),
        tip: '选择 .ofd 文件导入为文档内容',
        toast: '请选择 .ofd 文件',
        onClick: () => {
          ofdFileInput.click()
        }
      },
      {
        label: '导入 Excel',
        icon: icon(
          '<rect x="2" y="2.5" width="12" height="11" rx="1.5"/>' +
            '<path d="M2 6h12M2 9.8h12M7 2.5v11"/>'
        ),
        tip: '选择 .xlsx 文件导入为表格',
        toast: '请选择 .xlsx 文件',
        onClick: () => {
          excelFileInput.click()
        }
      },
      {
        label: '导出 Markdown',
        icon: icon(
          '<path d="M2 11V5l2.8 3L7.5 5v6M11.5 8V4M11.5 11.5l2.2-2.3M11.5 11.5L9.3 9.2"/>'
        ),
        tip: '将当前文档导出为 Markdown 文件',
        toast: '已导出 canvas-editor.md',
        onClick: () => {
          const markdown = command.executeExportMarkdown()
          const blob = new Blob([markdown], {
            type: 'text/markdown;charset=utf-8'
          })
          const url = URL.createObjectURL(blob)
          const a = document.createElement('a')
          a.href = url
          a.download = 'canvas-editor.md'
          // 部分浏览器（如 Safari）要求锚点挂载到文档中才能触发下载
          a.style.display = 'none'
          document.body.append(a)
          a.click()
          a.remove()
          URL.revokeObjectURL(url)
        }
      }
    ]
  },
  {
    name: '工具',
    buttons: [
      {
        label: '转大写',
        icon: icon(
          '<path d="M2 12.5L5.3 4l3.3 8.5M3.1 10h4.4M11 12.5v-7M9 7.5l2-2 2 2"/>'
        ),
        tip: '将选中的英文文本转为大写',
        toast: '已转为大写（需先选中文字）',
        onClick: () => {
          command.executeUpperCase()
        }
      },
      {
        label: '转小写',
        icon: icon(
          '<circle cx="4.6" cy="10" r="2.6"/>' +
            '<path d="M7.2 7.4v5.2M11 5.5v7M9 10.5l2 2 2-2"/>'
        ),
        tip: '将选中的英文文本转为小写',
        toast: '已转为小写（需先选中文字）',
        onClick: () => {
          command.executeLowerCase()
        }
      },
      {
        label: '忽略拼写词',
        icon: icon(
          '<path d="M2.5 8.5L5 11 8.5 6.5M10.5 9.5l3.5 3.5M14 9.5l-3.5 3.5"/>'
        ),
        tip: '将指定单词加入拼写检查忽略列表',
        toast: '输入单词后回车，加入忽略列表',
        onClick: () => {
          const word = window.prompt('请输入要忽略的单词')
          if (word) {
            command.executeSpellcheckIgnoreWord(word)
          }
        }
      },
      {
        label: '查找替换',
        icon: icon(
          '<circle cx="7" cy="7" r="4.5"/><path d="M10.2 10.2L14 14"/>'
        ),
        tip: '查找并替换文档内容（⌘/Ctrl+F）',
        toast: '已打开查找替换面板（⌘/Ctrl+F）',
        onClick: () => {
          command.executeFindReplace({
            onClose: () => {
              console.log('查找替换面板已关闭')
            }
          })
        }
      },
      {
        label: '@提及',
        icon: icon(
          '<circle cx="8" cy="8" r="2.8"/>' +
            '<path d="M10.8 8v1.3a1.9 1.9 0 0 0 3.8 0V8a6.2 6.2 0 1 0-2.6 5"/>'
        ),
        tip: '在光标处插入 @提及',
        toast: '已在光标处打开提及候选，也可直接输入 @',
        onClick: () => {
          command.executeMention()
        }
      },
      {
        label: '添加批注',
        icon: icon(
          '<rect x="2" y="2.5" width="12" height="9" rx="2"/>' +
            '<path d="M5.5 11.5v2.8l3-2.8"/>'
        ),
        tip: '为选中的文本添加批注',
        toast: '请先用鼠标选中一段文本',
        onClick: () => {
          command.executeAddComment()
        }
      }
    ]
  },
  {
    name: '游戏',
    buttons: [
      {
        label: '贪吃蛇',
        icon: icon(
          '<path d="M2.5 11.5c2.5 0 2.5-3 5-3s2.5-3 5-3"/>' +
            '<circle cx="13.2" cy="5.5" r="1.6"/>' +
            '<circle cx="13.5" cy="5.2" r="0.5" fill="currentColor" stroke="none"/>' +
            '<circle cx="13.2" cy="12" r="1.5"/>' +
            '<path d="M13.4 10.3l.6-1"/>'
        ),
        tip: '在光标处插入可玩的贪吃蛇游戏，成绩实时同步到文档',
        toast: '已插入贪吃蛇，点击游戏区开始',
        onClick: () => {
          command.executeSnake()
        }
      },
      {
        label: '打字挑战',
        icon: icon(
          '<rect x="1.8" y="4.2" width="12.4" height="7.6" rx="1.6"/>' +
            '<path d="M4.4 9.6h7.2"/>' +
            '<circle cx="4.6" cy="6.6" r="0.55" fill="currentColor" stroke="none"/>' +
            '<circle cx="7" cy="6.6" r="0.55" fill="currentColor" stroke="none"/>' +
            '<circle cx="9.4" cy="6.6" r="0.55" fill="currentColor" stroke="none"/>' +
            '<circle cx="11.8" cy="6.6" r="0.55" fill="currentColor" stroke="none"/>'
        ),
        tip: '在光标处插入打字挑战，照范文输入，判定行逐字符变色打分',
        toast: '已插入打字挑战，光标已就位，直接开打',
        onClick: () => {
          command.executeTyping()
        }
      }
    ]
  }
]

let toastTimer: number | undefined
let toastRemoveTimer: number | undefined

// 顶部居中 toast 操作反馈，多次触发时替换而非堆叠
function showToast(message: string) {
  window.clearTimeout(toastTimer)
  window.clearTimeout(toastRemoveTimer)
  document.querySelector('.toast')?.remove()
  const toastEl = document.createElement('div')
  toastEl.className = 'toast'
  toastEl.textContent = message
  document.body.appendChild(toastEl)
  // 强制 reflow 以触发进入动画
  void toastEl.offsetWidth
  toastEl.classList.add('toast--visible')
  toastTimer = window.setTimeout(() => {
    toastEl.classList.remove('toast--visible')
    // 等待淡出动画结束后移除节点
    toastRemoveTimer = window.setTimeout(() => toastEl.remove(), 250)
  }, 2000)
}

// 渲染侧边栏
const sidebar = document.querySelector<HTMLElement>('#sidebar')!
toolbarGroups.forEach(group => {
  const groupEl = document.createElement('div')
  groupEl.className = 'sidebar-group'
  const titleEl = document.createElement('div')
  titleEl.className = 'sidebar-group__title'
  titleEl.textContent = group.name
  groupEl.appendChild(titleEl)
  group.buttons.forEach(button => {
    const buttonEl = document.createElement('button')
    buttonEl.type = 'button'
    buttonEl.className = 'sidebar-group__button'
    buttonEl.title = button.tip
    const iconEl = document.createElement('span')
    iconEl.className = 'sidebar-group__icon'
    iconEl.innerHTML = button.icon
    const labelEl = document.createElement('span')
    labelEl.textContent = button.label
    buttonEl.append(iconEl, labelEl)
    buttonEl.onclick = () => {
      button.onClick()
      showToast(button.toast)
    }
    groupEl.appendChild(buttonEl)
  })
  sidebar.appendChild(groupEl)
})
;(window as any).editor = instance
