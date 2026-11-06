import type { Editor } from '@hufe921/canvas-editor'
import type {
  ISealImageData,
  ISealLang,
  ISealOptions,
  ISealPagingPayload,
  ISealPagingResult,
  ISealPlacePayload,
  ISealPlaceResult
} from './interface'
import { SealDialog } from './dialog'
import { SealPlacement } from './placement'
import { getEditorPageCount, placeSealElement } from './element'
import { placePagingSeal } from './paging'
import { DEFAULT_LOCALE, PLUGIN_LANG_MAP } from './constant'
import './style'

declare module '@hufe921/canvas-editor' {
  interface Command {
    executeSeal(options?: ISealOptions): void
    executeSealPlace(payload: ISealPlacePayload): void
    executeSealPaging(payload: ISealPagingPayload): ISealPagingResult | null
  }
}

class Seal {
  private editor: Editor
  private defaultOptions?: ISealOptions
  private placement: SealPlacement | null = null

  constructor(editor: Editor, defaultOptions?: ISealOptions) {
    this.editor = editor
    this.defaultOptions = defaultOptions
  }

  private getLang(options?: ISealOptions): ISealLang {
    // 国际化：优先单次调用 locale 配置，其次插件默认 locale 配置，
    // 再次编辑器 locale 配置，回退 zhCN
    const editorLocale = (this.editor.command as any).getOptions?.()
      .locale as string | undefined
    const currentLocale = (
      options?.locale ||
      this.defaultOptions?.locale ||
      editorLocale ||
      DEFAULT_LOCALE
    )
      .toLowerCase()
      .replace(/[-_]/g, '')
    const sourceLang =
      Object.entries(PLUGIN_LANG_MAP).find(
        ([key]) => key.toLowerCase() === currentLocale
      )?.[1] || PLUGIN_LANG_MAP[DEFAULT_LOCALE]
    return {
      ...sourceLang,
      ...this.defaultOptions?.lang,
      ...options?.lang
    }
  }

  private startPlacement(
    options: ISealOptions,
    lang: ISealLang,
    seal: ISealImageData
  ): void {
    // 重复进入落章模式先结束上一次
    this.placement?.stop()
    const onPlaced = (result: ISealPlaceResult) => {
      options.onPlaced?.(result)
    }
    const placement = new SealPlacement(this.editor, seal, {
      lang: { placeHint: lang.placeHint },
      onPlaced,
      onEnd: () => {
        if (this.placement === placement) {
          this.placement = null
        }
      }
    })
    this.placement = placement
    placement.start()
  }

  public execute(options?: ISealOptions): void {
    const mergedOptions: ISealOptions = {
      ...this.defaultOptions,
      ...options,
      lang: {
        ...this.defaultOptions?.lang,
        ...options?.lang
      }
    }
    const lang = this.getLang(options)
    const dialog = new SealDialog({
      lang,
      defaultBuild: mergedOptions.defaultBuild,
      pageCount: getEditorPageCount(this.editor),
      callbacks: {
        onPlaceStart: seal => {
          this.startPlacement(mergedOptions, lang, seal)
        },
        onPaging: (seal, fromPageNo, toPageNo) => {
          const result = placePagingSeal(this.editor, {
            value: seal.value,
            width: seal.width,
            height: seal.height,
            naturalWidth: seal.naturalWidth,
            naturalHeight: seal.naturalHeight,
            fromPageNo,
            toPageNo
          })
          if (result) {
            mergedOptions.onPagingPlaced?.(result)
          }
        }
      }
    })
    dialog.open()
  }
}

export default function sealPlugin(
  editor: Editor,
  defaultOptions?: ISealOptions
) {
  const command = editor.command
  const seal = new Seal(editor, defaultOptions)

  command.executeSeal = (options?: ISealOptions) => {
    seal.execute(options)
  }
  command.executeSealPlace = (payload: ISealPlacePayload) => {
    placeSealElement(editor, payload)
  }
  command.executeSealPaging = (payload: ISealPagingPayload) => {
    return placePagingSeal(editor, payload)
  }
}

export { buildSealImage } from './builder'
export { SealType } from './enum'
export type {
  ISealOptions,
  ISealLang,
  ISealBuildOptions,
  ISealBuiltImage,
  ISealImageData,
  ISealPlacePayload,
  ISealPlaceResult,
  ISealPagingPayload,
  ISealPagingResult
} from './interface'
