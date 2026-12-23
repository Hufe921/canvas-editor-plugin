import type { IMedicalExpressionDefinition } from '../interface'
import { createNumberField, escapeLatex } from './utils'

export const MENSTRUAL_HISTORY_2_TYPE = 'menstrualHistory2'

export interface IMenstrualHistory2Data {
  /** 经期（天），位于 X 形顶部 */
  menstrualDuration: string
  /** 初潮年龄（岁），位于 X 形左侧 */
  menarcheAge: string
  /** 周期（天），位于 X 形右侧 */
  menstrualCycle: string
  /** 末次月经／绝经年龄（岁），位于 X 形底部 */
  lastMenstrualPeriod: string
}

export const menstrualHistory2Definition: IMedicalExpressionDefinition<IMenstrualHistory2Data> = {
  type: MENSTRUAL_HISTORY_2_TYPE,
  name: '月经史2',
  dialogTitle: '请输入月经史值',
  layout: 'diagonal',
  fields: [
    createNumberField('menstrualDuration', '经期（天）：'),
    createNumberField('menarcheAge', '初潮年龄(岁)：'),
    createNumberField('menstrualCycle', '周期（天）：'),
    createNumberField('lastMenstrualPeriod', '末次月经/绝经年龄(岁)：')
  ],
  createDefaultData: () => ({
    menstrualDuration: '14',
    menarcheAge: '14',
    menstrualCycle: '14',
    lastMenstrualPeriod: '14'
  }),
  toLatex: data =>
    `\\begin{array}{ccc}& ${escapeLatex(
      data.menstrualDuration
    )} & \\\\${escapeLatex(data.menarcheAge)} & & ${escapeLatex(
      data.menstrualCycle
    )}\\\\& ${escapeLatex(data.lastMenstrualPeriod)} & \\end{array}`
}
