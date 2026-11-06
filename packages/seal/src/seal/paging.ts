import { ImageDisplay } from '@hufe921/canvas-editor'
import type { Editor } from '@hufe921/canvas-editor'
import type { ISealPagingPayload, ISealPagingResult } from './interface'
import { DEFAULT_PAGING_OFFSET_X } from './constant'
import {
  createSealElement,
  createUUID,
  getEditorPageCount,
  insertSealElementsAtPage,
  removeSealElements
} from './element'

// 插入（或刷新）骑缝章：整枚印章按页均分为 N 片，
// 每页右缘放置一片（imgCrop 取源图对应切片，imgFloatPosition 定位到页右侧）。
// 重复调用会先清除文档中已有的骑缝章再重新插入。
export function placePagingSeal(
  editor: Editor,
  payload: ISealPagingPayload
): ISealPagingResult | null {
  const command = editor.command
  const pageCount = getEditorPageCount(editor)
  if (pageCount <= 0) return null

  const fromPageNo = Math.min(Math.max(payload.fromPageNo ?? 1, 1), pageCount)
  const toPageNo = Math.min(
    Math.max(payload.toPageNo ?? pageCount, fromPageNo),
    pageCount
  )
  const count = toPageNo - fromPageNo + 1

  // 刷新：先移除旧骑缝章
  removeSealElements(editor, 'paging')

  const options = command.getOptions()
  // 页面尺寸为未缩放逻辑值；横版时宽高互换
  const isHorizontal = options.paperDirection === 'horizontal'
  const pageWidth = isHorizontal ? options.height : options.width
  const pageHeight = isHorizontal ? options.width : options.height

  const naturalHeight = payload.naturalHeight ?? payload.height
  // 每页切片：显示宽 = 总宽 / 页数；源图切片按源图像素等分
  const sliceWidth = payload.width / count
  const sliceNaturalWidth = payload.naturalWidth / count
  const offsetX = payload.offsetX ?? DEFAULT_PAGING_OFFSET_X
  const y = payload.y ?? (pageHeight - payload.height) / 2
  const x = pageWidth - sliceWidth - offsetX

  const groupId = createUUID()
  let placed = 0
  for (let index = 0; index < count; index++) {
    // 每页切片单独插入到该页内容流（浮动图片绘制在元素所在页）
    const element = createSealElement(
      {
        value: payload.value,
        width: sliceWidth,
        height: payload.height,
        // 编辑器内部页码从 0 开始
        pageNo: fromPageNo - 1 + index,
        x,
        y,
        display: payload.display ?? ImageDisplay.FLOAT_TOP,
        imgCrop: {
          x: index * sliceNaturalWidth,
          y: 0,
          width: sliceNaturalWidth,
          height: naturalHeight
        }
      },
      'paging',
      groupId
    )
    if (!insertSealElementsAtPage(editor, [element], fromPageNo - 1 + index)) {
      break
    }
    placed++
  }
  if (!placed) return null
  return { count: placed, fromPageNo, toPageNo }
}
