import { Editor, ElementType } from '@hufe921/canvas-editor'
import type { IElement } from '@hufe921/canvas-editor'
import { openMedicalExpressionDialog } from './dialog'
import { renderMedicalExpression } from './renderer'
import {
  DEFAULT_EXPRESSION_FONT_SIZE,
  DEFAULT_EXPRESSION_HEIGHT,
  DEFAULT_EXPRESSION_WIDTH,
  MEDICAL_EXPRESSION_EXTENSION_KEY,
  PLUGIN_NAME
} from './constant'
import { builtInMedicalExpressions } from './expressions'
import type {
  AnyMedicalExpressionDefinition,
  IMedicalExpressionDefinition,
  IMedicalExpressionExtension,
  IMedicalExpressionInsertOptions,
  IMedicalExpressionPluginOptions
} from './interface'
import './style/index.css'

declare module '@hufe921/canvas-editor' {
  interface Command {
    executeInsertMedicalExpression<T = Record<string, string>>(
      type: string,
      options?: IMedicalExpressionInsertOptions<T>
    ): void
  }
}

function createUUID(): string {
  return (
    globalThis.crypto?.randomUUID?.() ||
    `${Date.now()}-${Math.random().toString(36).slice(2)}`
  )
}

class MedicalExpressions {
  private editor: Editor
  private defaultOptions: IMedicalExpressionPluginOptions
  private definitions: Map<string, AnyMedicalExpressionDefinition>
  private closeDialog: (() => void) | null = null

  constructor(editor: Editor, options: IMedicalExpressionPluginOptions = {}) {
    this.editor = editor
    this.defaultOptions = options
    this.definitions = new Map(
      [...builtInMedicalExpressions, ...(options.expressions || [])].map(
        definition => [definition.type, definition]
      )
    )
    editor.eventBus.on('imageDblclick', this.imageDblclickHandler)
    editor.register.contextMenuList([
      {
        name: '编辑医学表达式',
        when: payload =>
          !payload.isReadonly &&
          payload.startElement === payload.endElement &&
          !!this.getExtension(payload.startElement),
        callback: (_command, context) => {
          if (context.startElement) this.edit(context.startElement)
        }
      }
    ])
  }

  private getExtension(
    element: IElement | null | undefined
  ): IMedicalExpressionExtension | null {
    if (element?.type !== ElementType.IMAGE) return null
    const extension = element.extension as
      | Record<string, IMedicalExpressionExtension>
      | null
      | undefined
    const medicalExpression = extension?.[MEDICAL_EXPRESSION_EXTENSION_KEY]
    if (
      !medicalExpression ||
      typeof medicalExpression.type !== 'string' ||
      !medicalExpression.data
    ) {
      return null
    }
    return medicalExpression
  }

  private imageDblclickHandler = (payload: { element: IElement }) => {
    this.edit(payload.element)
  }

  private getAvailableWidth(): number {
    const command = this.editor.command
    const editorOptions = command.getOptions()
    const { width, margins, table } = editorOptions
    let availableWidth = width - margins[1] - margins[3]
    const rangeContext = command.getRangeContext()
    if (
      rangeContext?.isTable &&
      rangeContext.tableElement &&
      rangeContext.trIndex !== null &&
      rangeContext.tdIndex !== null
    ) {
      const { tableElement, trIndex, tdIndex } = rangeContext
      const tdList = tableElement.trList?.[trIndex]?.tdList
      const td = tdList?.[tdIndex]
      if (td) {
        let tdWidth = td.width
        if (!tdWidth && tableElement.colgroup && tdList) {
          const startColIndex = tdList
            .slice(0, tdIndex)
            .reduce((total, item) => total + (item.colspan || 1), 0)
          tdWidth = tableElement.colgroup
            .slice(startColIndex, startColIndex + (td.colspan || 1))
            .reduce((total, col) => total + col.width, 0)
        }
        if (tdWidth) {
          // 与编辑器表格排版一致，单元格内容宽度需扣除左右内边距
          availableWidth = tdWidth - table.tdPadding[1] - table.tdPadding[3]
        }
      }
    }
    return Math.max(Math.floor(availableWidth), 1)
  }

  private edit(element: IElement) {
    const extension = this.getExtension(element)
    if (!extension) return
    const definition = this.definitions.get(extension.type)
    if (!definition) return
    this.open(
      definition,
      {
        data: extension.data,
        autoSize: extension.autoSize,
        fontSize: extension.fontSize,
        width: element.width,
        height: element.height
      },
      element
    )
  }

  private open<T>(
    definition: IMedicalExpressionDefinition<T>,
    options: IMedicalExpressionInsertOptions<T>,
    editElement?: IElement
  ) {
    this.closeDialog?.()
    const command = this.editor.command
    // 页面首次打开且尚未建立光标时，插入到主文档末尾
    if (!editElement && command.getRange().startIndex < 0) {
      command.executeFocus()
    }
    const editorOptions = command.getOptions()
    const fontSize =
      options.fontSize ||
      editElement?.size ||
      command.getRangeContext()?.startElement?.size ||
      editorOptions.defaultSize ||
      DEFAULT_EXPRESSION_FONT_SIZE
    const availableWidth = this.getAvailableWidth()
    this.closeDialog = openMedicalExpressionDialog({
      definition,
      data: {
        ...definition.createDefaultData(),
        ...options.data
      },
      autoSize: options.autoSize !== false,
      onCancel: options.onCancel,
      onConfirm: async (data, autoSize) => {
        const latex = definition.toLatex(data)
        const rendered = await renderMedicalExpression(latex, definition.layout, {
          fontSize,
          maxWidth: autoSize ? availableWidth : undefined
        })
        const width = autoSize
          ? rendered.width
          : editElement?.width ||
            options.width ||
            this.defaultOptions.width ||
            DEFAULT_EXPRESSION_WIDTH
        const height = autoSize
          ? rendered.height
          : editElement?.height ||
            options.height ||
            this.defaultOptions.height ||
            DEFAULT_EXPRESSION_HEIGHT
        const extension = {
          [MEDICAL_EXPRESSION_EXTENSION_KEY]: {
            type: definition.type,
            data,
            autoSize,
            fontSize: rendered.fontSize
          }
        }
        const properties = { value: rendered.value, width, height, extension }

        if (
          editElement?.id &&
          command.getElementById({ id: editElement.id }).length
        ) {
          command.executeUpdateElementById({ id: editElement.id, properties })
        } else {
          command.executeInsertElementList([
            {
              ...properties,
              id: editElement?.id || createUUID(),
              type: ElementType.IMAGE,
              // 双击打开表达式弹窗，而不是编辑器内置图片预览
              imgPreviewDisabled: true
            }
          ])
        }
        options.onConfirm?.({
          type: definition.type,
          data,
          latex,
          autoSize
        })
      }
    })
  }

  public execute<T>(
    type: string,
    options: IMedicalExpressionInsertOptions<T> = {}
  ) {
    const definition = this.definitions.get(type) as
      | IMedicalExpressionDefinition<T>
      | undefined
    if (!definition) {
      throw new Error(`未注册的医学表达式类型：${type}`)
    }
    this.open(definition, options)
  }
}

export default function medicalExpressionsPlugin(
  editor: Editor,
  options: IMedicalExpressionPluginOptions = {}
) {
  const medicalExpressions = new MedicalExpressions(editor, options)
  editor.command.executeInsertMedicalExpression = (type, commandOptions) => {
    medicalExpressions.execute(type, commandOptions)
  }
}

export { MedicalExpressions, PLUGIN_NAME, MEDICAL_EXPRESSION_EXTENSION_KEY }
export {
  builtInMedicalExpressions,
  menstrualHistory1Definition,
  MENSTRUAL_HISTORY_1_TYPE,
  menstrualHistory2Definition,
  MENSTRUAL_HISTORY_2_TYPE
} from './expressions'
export type { IMenstrualHistory1Data, IMenstrualHistory2Data } from './expressions'
export type {
  AnyMedicalExpressionDefinition,
  IMedicalExpressionDefinition,
  IMedicalExpressionExtension,
  IMedicalExpressionField,
  IMedicalExpressionInsertOptions,
  IMedicalExpressionPluginOptions,
  IMedicalExpressionResult,
  MedicalExpressionLayout
} from './interface'
