import {
  ElementType,
  ImageDisplay,
  LocationPosition
} from '@hufe921/canvas-editor'
import type { Editor, IElement } from '@hufe921/canvas-editor'
import type { ISealPlacePayload } from './interface'

// 写入元素 extension 的印章元数据（普通章 / 骑缝章分组）
export interface ISealElementData {
  sealData: {
    kind: 'place' | 'paging'
    groupId: string
  }
}

// 生成元素 id（非安全上下文下 crypto.randomUUID 不可用时降级）
export function createUUID(): string {
  return (
    globalThis.crypto?.randomUUID?.() ||
    `${Date.now()}-${Math.random().toString(36).slice(2)}`
  )
}

// 获取编辑器容器内页面 canvas（仅主页面 canvas 带 data-index 属性）
function getPageCanvasList(editor: Editor): HTMLCanvasElement[] {
  const container = editor.command.getContainer()
  if (!container) return []
  return Array.from(
    container.querySelectorAll<HTMLCanvasElement>('canvas[data-index]')
  )
}

// 页数：统计页面 canvas 数量（连续页模式恒为 1，骑缝章仅适用分页模式）
export function getEditorPageCount(editor: Editor): number {
  return getPageCanvasList(editor).length
}

export function isSealElement(element: IElement): boolean {
  const extension = element.extension as ISealElementData | null | undefined
  return element.type === ElementType.IMAGE && !!extension?.sealData
}

// 删除指定类型的印章元素（骑缝章刷新时清除旧组），返回删除数量
export function removeSealElements(
  editor: Editor,
  kind: 'place' | 'paging' | 'all'
): number {
  const command = editor.command
  const data = command.getValue({ extraPickAttrs: ['id'] })
  let removed = 0
  const lists = [data.data.main, data.data.header, data.data.footer]
  lists.forEach(list => {
    list?.forEach(element => {
      if (!element.id) return
      const extension = element.extension as
        | ISealElementData
        | null
        | undefined
      const sealData = extension?.sealData
      if (
        element.type === ElementType.IMAGE &&
        sealData &&
        (kind === 'all' || sealData.kind === kind)
      ) {
        command.executeDeleteElementById({ id: element.id })
        removed++
      }
    })
  })
  return removed
}

// 创建印章浮动图片元素（pageNo 为编辑器内部 0 起始页码）
export function createSealElement(
  payload: ISealPlacePayload & { imgCrop?: IElement['imgCrop'] },
  kind: 'place' | 'paging',
  groupId: string
): IElement {
  return {
    id: createUUID(),
    type: ElementType.IMAGE,
    value: payload.value,
    width: payload.width,
    height: payload.height,
    imgDisplay: payload.display ?? ImageDisplay.FLOAT_TOP,
    imgFloatPosition: {
      x: payload.x,
      y: payload.y,
      pageNo: payload.pageNo
    },
    imgCrop: payload.imgCrop,
    // 禁用编辑器内置缩放工具与预览，印章保持原尺寸
    imgToolDisabled: true,
    imgPreviewDisabled: true,
    extension: {
      sealData: { kind, groupId }
    }
  }
}

// 浮动图片实际绘制在元素所处的“内容流页”上（编辑器不读取
// imgFloatPosition.pageNo），因此必须把元素插入到目标页的内容流中。
// 通过 focus(rowNo) 将光标定位到目标页行首后插入实现。
// 行随页单调递增：倍增探测上界 + 二分查找目标页首行。
function focusPageStart(editor: Editor, pageNo: number): boolean {
  const command = editor.command
  // 探测行所在页；行不存在（越界）返回 null。
  // 每次探测前重置到第 0 行，避免“range 未变化”被误判为有效行。
  const probeRow = (rowNo: number): number | null => {
    command.executeFocus({
      rowNo: 0,
      position: LocationPosition.BEFORE,
      isMoveCursorToVisible: false
    })
    const before = command.getRange()
    command.executeFocus({
      rowNo,
      position: LocationPosition.BEFORE,
      isMoveCursorToVisible: false
    })
    const after = command.getRange()
    if (
      after.startIndex === before.startIndex &&
      after.endIndex === before.endIndex
    ) {
      return null
    }
    return command.getRangeContext()?.startPageNo ?? 0
  }
  if (pageNo === 0) {
    command.executeFocus({
      rowNo: 0,
      position: LocationPosition.BEFORE,
      isMoveCursorToVisible: false
    })
    return command.getRangeContext()?.startPageNo === 0
  }
  // 倍增：找到第一个位于目标页或越界的行号
  let hi = 1
  let hiPage = probeRow(hi)
  while (hiPage != null && hiPage < pageNo) {
    hi *= 2
    if (hi > 1e6) return false
    hiPage = probeRow(hi)
  }
  // 二分：越界行视为无穷大页
  let lo = hi >= 2 ? hi / 2 : 0
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    const page = probeRow(mid)
    if (page == null || page >= pageNo) {
      hi = mid
    } else {
      lo = mid + 1
    }
  }
  const finalPage = probeRow(lo)
  if (finalPage !== pageNo) return false
  // 行首位于控件内时向后寻找非控件行，避免印章被写入控件值
  const isWithinControl = () => {
    const current = command.getRangeContext()
    return (
      !!current?.startElement?.controlId || !!current?.startElement?.control
    )
  }
  if (isWithinControl()) {
    for (let nudge = 1; nudge <= 3; nudge++) {
      const page = probeRow(lo + nudge)
      if (page !== pageNo) break
      if (!isWithinControl()) break
    }
  }
  return command.getRangeContext()?.startPageNo === pageNo
}

// 插入印章元素到指定页（pageNo 为 0 起始）的内容流：
// focus 定位行首 + 行首插入，浮动元素 0x0 不影响排版与分页。
export function insertSealElementsAtPage(
  editor: Editor,
  elements: IElement[],
  pageNo: number
): boolean {
  if (!elements.length) return false
  if (!focusPageStart(editor, pageNo)) return false
  editor.command.executeInsertElementList(elements)
  repaintAfterImageLoad(editor, elements[0].value)
  return true
}

// 在光标处插入印章元素（光标所在页即绘制页）。
// 用于点击落章：编辑器原生点击已将光标置于点击位置所在页。
export function insertSealElementsAtCursor(
  editor: Editor,
  elements: IElement[]
): boolean {
  if (!elements.length) return false
  const range = editor.command.getRange()
  if (range.startIndex < 0) return false
  editor.command.executeInsertElementList(elements)
  repaintAfterImageLoad(editor, elements[0].value)
  return true
}

// 浮动图片异步加载完成后可能错过内部重绘窗口，图片就绪后强制重绘一次
function repaintAfterImageLoad(editor: Editor, value: string): void {
  const image = new Image()
  image.onload = image.onerror = () => {
    window.setTimeout(() => {
      editor.command.executeForceUpdate()
    })
  }
  image.src = value
}

// 编程式落章：pageNo 对外从 1 开始，内部转为 0 开始
export function placeSealElement(
  editor: Editor,
  payload: ISealPlacePayload
): void {
  const element = createSealElement(
    { ...payload, pageNo: payload.pageNo - 1 },
    'place',
    createUUID()
  )
  insertSealElementsAtPage(editor, [element], payload.pageNo - 1)
}
