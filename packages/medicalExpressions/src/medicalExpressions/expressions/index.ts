import { menstrualHistory1Definition } from './menstrualHistory1'
import { menstrualHistory2Definition } from './menstrualHistory2'
import type { AnyMedicalExpressionDefinition } from '../interface'

// 新增内置表达式时，只需添加独立定义并注册到此列表
export const builtInMedicalExpressions: AnyMedicalExpressionDefinition[] = [
  menstrualHistory1Definition,
  menstrualHistory2Definition
]

export { menstrualHistory1Definition, MENSTRUAL_HISTORY_1_TYPE } from './menstrualHistory1'
export type { IMenstrualHistory1Data } from './menstrualHistory1'
export { menstrualHistory2Definition, MENSTRUAL_HISTORY_2_TYPE } from './menstrualHistory2'
export type { IMenstrualHistory2Data } from './menstrualHistory2'
