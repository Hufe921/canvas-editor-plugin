import { EDITOR_COMPONENT, EditorComponent } from '@hufe921/canvas-editor'
import type { Editor } from '@hufe921/canvas-editor'
import type { ISealImageData, ISealPlaceResult } from './interface'
import { PLUGIN_PREFIX } from './constant'
import {
  createUUID,
  createSealElement,
  insertSealElementsAtCursor
} from './element'

// 命中页信息（pageNo 为编辑器内部 0 起始页码）
interface IHitPage {
  pageNo: number
  rect: DOMRect
}

// 点击落章模式：文档上跟随半透明印章预览，
// 点击时按页面 canvas 命中页并换算页面坐标落章，Esc / 右键结束。
export class SealPlacement {
  private editor: Editor
  private seal: ISealImageData
  private lang: { placeHint: string }
  private onPlaced?: (result: ISealPlaceResult) => void
  private onEnd?: () => void
  private ghost: HTMLDivElement | null = null
  private tip: HTMLDivElement | null = null
  private container: HTMLDivElement | null = null
  private cursorCanvasList: HTMLCanvasElement[] = []

  constructor(
    editor: Editor,
    seal: ISealImageData,
    options: {
      lang: { placeHint: string }
      onPlaced?: (result: ISealPlaceResult) => void
      onEnd?: () => void
    }
  ) {
    this.editor = editor
    this.seal = seal
    this.lang = options.lang
    this.onPlaced = options.onPlaced
    this.onEnd = options.onEnd
  }

  public start(): void {
    const container = this.editor.command.getContainer()
    if (!container) return
    this.container = container

    // 落章预览：跟随鼠标的半透明印章
    const scale = this.editor.command.getOptions().scale
    const ghost = document.createElement('div')
    ghost.classList.add(`${PLUGIN_PREFIX}-ghost`)
    ghost.setAttribute(EDITOR_COMPONENT, EditorComponent.COMPONENT)
    const ghostImage = document.createElement('img')
    ghostImage.src = this.seal.value
    ghostImage.style.width = `${this.seal.width * scale}px`
    ghostImage.style.height = `${this.seal.height * scale}px`
    ghost.append(ghostImage)
    document.body.append(ghost)
    this.ghost = ghost

    // 顶部操作提示条
    const tip = document.createElement('div')
    tip.classList.add(`${PLUGIN_PREFIX}-placement-tip`)
    tip.setAttribute(EDITOR_COMPONENT, EditorComponent.COMPONENT)
    tip.innerText = this.lang.placeHint
    document.body.append(tip)
    this.tip = tip

    // 页面 canvas 光标改为十字
    this.cursorCanvasList = this.getPageCanvasList()
    this.cursorCanvasList.forEach(canvas => {
      canvas.style.cursor = 'crosshair'
    })

    container.addEventListener('mousemove', this.mousemoveHandler, true)
    container.addEventListener('click', this.clickHandler, true)
    container.addEventListener('contextmenu', this.contextmenuHandler, true)
    document.addEventListener('keydown', this.keydownHandler, true)
  }

  public stop(): void {
    this.container?.removeEventListener(
      'mousemove',
      this.mousemoveHandler,
      true
    )
    this.container?.removeEventListener('click', this.clickHandler, true)
    this.container?.removeEventListener(
      'contextmenu',
      this.contextmenuHandler,
      true
    )
    document.removeEventListener('keydown', this.keydownHandler, true)
    this.cursorCanvasList.forEach(canvas => {
      canvas.style.cursor = 'text'
    })
    this.cursorCanvasList = []
    this.ghost?.remove()
    this.tip?.remove()
    this.ghost = null
    this.tip = null
    this.container = null
    this.onEnd?.()
  }

  private getPageCanvasList(): HTMLCanvasElement[] {
    if (!this.container) return []
    return Array.from(
      this.container.querySelectorAll<HTMLCanvasElement>('canvas[data-index]')
    )
  }

  // 命中页：遍历页面 canvas 的视口矩形，返回包含点击坐标的页
  private hitPage(clientX: number, clientY: number): IHitPage | null {
    const canvases = this.getPageCanvasList()
    for (const canvas of canvases) {
      const rect = canvas.getBoundingClientRect()
      if (
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom
      ) {
        return { pageNo: Number(canvas.dataset.index), rect }
      }
    }
    return null
  }

  private mousemoveHandler = (evt: MouseEvent) => {
    if (!this.ghost) return
    const scale = this.editor.command.getOptions().scale
    const width = this.seal.width * scale
    const height = this.seal.height * scale
    // 印章中心跟随鼠标
    this.ghost.style.left = `${evt.clientX - width / 2}px`
    this.ghost.style.top = `${evt.clientY - height / 2}px`
  }

  private clickHandler = (evt: MouseEvent) => {
    if (evt.button !== 0) return
    const hitPage = this.hitPage(evt.clientX, evt.clientY)
    if (!hitPage) return
    // 阻断 click 的默认行为（编辑器 click 逻辑），
    // mousedown/mouseup 不拦截——编辑器原生处理已把光标定位到点击位置所在页
    evt.preventDefault()
    evt.stopPropagation()
    const scale = this.editor.command.getOptions().scale
    // 换算页面逻辑坐标（未缩放），印章中心对准点击位置
    const x =
      (evt.clientX - hitPage.rect.left) / scale - this.seal.width / 2
    const y =
      (evt.clientY - hitPage.rect.top) / scale - this.seal.height / 2
    const element = createSealElement(
      {
        value: this.seal.value,
        width: this.seal.width,
        height: this.seal.height,
        pageNo: hitPage.pageNo,
        x,
        y
      },
      'place',
      createUUID()
    )
    const inserted = insertSealElementsAtCursor(this.editor, [element])
    if (inserted) {
      this.onPlaced?.({ pageNo: hitPage.pageNo + 1, x, y })
    }
  }

  private contextmenuHandler = (evt: MouseEvent) => {
    evt.preventDefault()
    evt.stopPropagation()
    this.stop()
  }

  private keydownHandler = (evt: KeyboardEvent) => {
    if (evt.key !== 'Escape') return
    evt.preventDefault()
    evt.stopPropagation()
    this.stop()
  }
}
