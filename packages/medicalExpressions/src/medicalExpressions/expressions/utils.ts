import type { IMedicalExpressionField } from '../interface'

const LATEX_ESCAPE_MAP: Record<string, string> = {
  '\\': '\\textbackslash{}',
  '{': '\\{',
  '}': '\\}',
  '#': '\\#',
  $: '\\$',
  '%': '\\%',
  '&': '\\&',
  _: '\\_',
  '^': '\\^{}',
  '~': '\\~{}'
}

// 输入值也可能来自历史文档，转义后再交给 KaTeX，避免破坏公式结构
export function escapeLatex(value: string): string {
  return value.replace(
    /[\\{}#$%&_^~]/g,
    character => LATEX_ESCAPE_MAP[character]
  )
}

export function createNumberField<T>(
  key: keyof T,
  label: string
): IMedicalExpressionField<T> {
  return { key, label, inputType: 'number', min: 0, step: 'any', required: true }
}
