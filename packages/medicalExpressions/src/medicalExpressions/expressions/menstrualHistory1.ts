import type { IMedicalExpressionDefinition } from '../interface'
import { createNumberField, escapeLatex } from './utils'

export const MENSTRUAL_HISTORY_1_TYPE = 'menstrualHistory1'

export interface IMenstrualHistory1Data {
  /** 初潮年龄（岁） */
  menarcheAge: string
  /** 经期（天） */
  menstrualDuration: string
  /** 末次月经／绝经年龄（岁） */
  lastMenstrualPeriod: string
  /** 周期（天） */
  menstrualCycle: string
}

export const menstrualHistory1Definition: IMedicalExpressionDefinition<IMenstrualHistory1Data> = {
  type: MENSTRUAL_HISTORY_1_TYPE,
  name: '月经史1',
  dialogTitle: '请输入月经史值',
  layout: 'quadrant',
  fields: [
    createNumberField('menarcheAge', '初潮年龄(岁)'),
    createNumberField('menstrualDuration', '经期(天)'),
    createNumberField('lastMenstrualPeriod', '末次月经/绝经年龄(岁)'),
    createNumberField('menstrualCycle', '周期(天)')
  ],
  createDefaultData: () => ({
    menarcheAge: '14',
    menstrualDuration: '14',
    lastMenstrualPeriod: '14',
    menstrualCycle: '14'
  }),
  toLatex: data =>
    `\\begin{array}{c|c}${escapeLatex(data.menarcheAge)} & ${escapeLatex(
      data.menstrualDuration
    )}\\\\[4pt]\\hline ${escapeLatex(data.lastMenstrualPeriod)} & ${escapeLatex(
      data.menstrualCycle
    )}\\end{array}`
}
