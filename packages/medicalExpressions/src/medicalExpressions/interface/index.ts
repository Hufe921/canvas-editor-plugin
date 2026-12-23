export type MedicalExpressionLayout = 'grid' | 'quadrant' | 'diagonal'

export interface IMedicalExpressionField<T> {
  key: keyof T
  label: string
  inputType?: 'text' | 'number'
  placeholder?: string
  required?: boolean
  min?: number
  max?: number
  step?: string
}

export interface IMedicalExpressionDefinition<T = Record<string, string>> {
  /** 表达式唯一标识，随文档持久化 */
  type: string
  /** 工具栏等场景使用的名称 */
  name: string
  /** 弹窗标题 */
  dialogTitle: string
  fields: IMedicalExpressionField<T>[]
  layout?: MedicalExpressionLayout
  createDefaultData: () => T
  toLatex: (data: T) => string
  /** 返回错误文案则阻止提交 */
  validate?: (data: T) => string | null
}

export type AnyMedicalExpressionDefinition = IMedicalExpressionDefinition<any>

export interface IMedicalExpressionResult<T> {
  type: string
  data: T
  latex: string
  autoSize: boolean
}

export interface IMedicalExpressionInsertOptions<T> {
  /** 弹窗初始值，未提供的字段使用表达式默认值 */
  data?: Partial<T>
  /** 是否按光标字号和区域可用宽度自动调整，默认 true */
  autoSize?: boolean
  /** 指定渲染字号；默认取当前光标字号，其次取编辑器默认字号 */
  fontSize?: number
  /** 关闭自动调整大小时使用的尺寸 */
  width?: number
  height?: number
  onConfirm?: (result: IMedicalExpressionResult<T>) => void
  onCancel?: () => void
}

export interface IMedicalExpressionPluginOptions {
  /** 追加自定义表达式；同 type 时覆盖内置定义 */
  expressions?: AnyMedicalExpressionDefinition[]
  /** 关闭自动调整大小时的默认尺寸 */
  width?: number
  height?: number
}

export interface IMedicalExpressionExtension<T = Record<string, string>> {
  type: string
  data: T
  autoSize: boolean
  /** 实际渲染字号，用于二次编辑时保持尺寸规则一致 */
  fontSize?: number
}
