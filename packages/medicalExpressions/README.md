# canvas-editor-plugin-medical-expressions

可扩展的医学表达式插件。内置 `月经史1`（十字分割四象限）和 `月经史2`（X 形四分区），通过表单录入数值，确认后使用 KaTeX 生成行内 SVG 公式；双击公式可回填并再次编辑。

## 使用

```ts
import medicalExpressionsPlugin, {
  MENSTRUAL_HISTORY_1_TYPE
} from '@hufe921/canvas-editor-plugin-medical-expressions'

editor.use(medicalExpressionsPlugin)

editor.command.executeInsertMedicalExpression(MENSTRUAL_HISTORY_1_TYPE, {
  data: {
    menarcheAge: '14',
    menstrualDuration: '5',
    lastMenstrualPeriod: '50',
    menstrualCycle: '28'
  },
  onConfirm: result => {
    console.log(result.type, result.data, result.latex)
  }
})
```

插件将结构化数据保存在图片元素的 `extension.medicalExpression` 中，因此文档保存并恢复后仍可双击编辑。`imgPreviewDisabled` 会禁用这类图片的默认预览。

## 自动调整大小

勾选“自动调整大小”后，公式优先使用当前光标处的文本字号，未单独设置字号时使用编辑器的 `defaultSize`。公式宽度超出当前区域时会等比缩小：主文档按页面宽度减去左右页边距计算，表格内按单元格宽度减去左右内边距计算，高度随公式自然高度自动调整。

取消勾选时使用固定宽高，可在命令选项中通过 `width`、`height` 设置。也可通过 `fontSize` 显式指定渲染字号：

```ts
editor.command.executeInsertMedicalExpression(MENSTRUAL_HISTORY_1_TYPE, {
  fontSize: 24
})
```

## 新增表达式

实现 `IMedicalExpressionDefinition<T>`，再通过插件选项注册。核心弹窗、渲染和二次编辑逻辑无需修改：

```ts
const customExpression = {
  type: 'customExpression',
  name: '自定义表达式',
  dialogTitle: '请输入数值',
  fields: [
    { key: 'value', label: '数值', inputType: 'number', required: true }
  ],
  createDefaultData: () => ({ value: '0' }),
  toLatex: data => data.value
}

editor.use(medicalExpressionsPlugin, {
  expressions: [customExpression]
})
```

新增仓库内置表达式时，在 `src/medicalExpressions/expressions/` 中新增定义，并加入 `expressions/index.ts` 的 `builtInMedicalExpressions` 列表。
