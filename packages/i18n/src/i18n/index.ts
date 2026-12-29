import Editor from '@hufe921/canvas-editor'
import { II18nPluginOption } from './interface'

// 核心入口不引用任何语言包；业务侧通过 locales/* 子路径按需引入
export default function i18nPlugin(
  editor: Editor,
  options: II18nPluginOption = {}
) {
  for (const [locale, lang] of Object.entries(options.langMap || {})) {
    editor.register.langMap(locale, lang)
  }
  if (options.locale) {
    editor.command.executeSetLocale(options.locale)
  }
}

export type { DeepPartial, II18nLang, II18nPluginOption } from './interface'
