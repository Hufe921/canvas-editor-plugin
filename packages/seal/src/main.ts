import Editor from '@hufe921/canvas-editor'
import sealPlugin from './seal'

window.onload = function () {
  const container = document.querySelector<HTMLDivElement>('#editor')!
  const instance = new Editor(container, {
    main: [
      { value: '盖章演示文档。\n' },
      {
        value:
          '点击「盖章」按钮打开印章面板：可生成圆形公章 / 椭圆章，或上传透明底图片。' +
          '普通盖章模式下点击文档任意位置落章（Esc 结束）；骑缝章模式自动按页切分印章贴右缘。\n'
      },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' },
      { value: '\n' }
    ]
  })
  instance.use(sealPlugin)

  const openBtn = document.querySelector('#open-seal') as HTMLButtonElement
  openBtn.onclick = () => {
    instance.command.executeSeal()
  }
  ;(window as any).editor = instance
}
