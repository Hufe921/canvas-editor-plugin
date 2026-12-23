import Editor from '@hufe921/canvas-editor'
import medicalExpressionsPlugin, {
  MENSTRUAL_HISTORY_1_TYPE
} from './medicalExpressions'

window.onload = () => {
  const container = document.querySelector<HTMLDivElement>('#editor')!
  const instance = new Editor(container, {
    main: [{ value: '请在下方插入月经史1：' }]
  })
  instance.use(medicalExpressionsPlugin)
  document.querySelector<HTMLButtonElement>('#insert')!.onclick = () => {
    instance.command.executeInsertMedicalExpression(MENSTRUAL_HISTORY_1_TYPE)
  }
  ;(window as any).editor = instance
}
