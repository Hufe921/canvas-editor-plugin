import { ILang } from '@hufe921/canvas-editor'

interface ITableLangExtension {
  autoFitToContent: string
  autoFitToPage: string
  verticalAlign: string
  verticalAlignTop: string
  verticalAlignMiddle: string
  verticalAlignBottom: string
  border: string
  borderAll: string
  borderEmpty: string
  borderDash: string
  borderExternal: string
  borderInternal: string
  borderTd: string
  borderTdTop: string
  borderTdRight: string
  borderTdBottom: string
  borderTdLeft: string
  borderTdForward: string
  borderTdBack: string
}

// 补齐 canvas-editor@1.0.2 运行时支持、但公开 ILang 类型尚未包含的字段
export interface II18nLang extends ILang {
  contextmenu: ILang['contextmenu'] & {
    table: ILang['contextmenu']['table'] & ITableLangExtension
  }
  frame: {
    header: string
    footer: string
  }
  pageBreak: {
    displayName: string
  }
  zone: {
    headerTip: string
    footerTip: string
  }
}

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
}

export interface II18nPluginOption {
  // 注册语言包后立即切换到的语言；不传则保持编辑器当前语言
  locale?: string
  // 追加语言或覆盖内置语言包的部分文案
  langMap?: Record<string, DeepPartial<II18nLang>>
}
