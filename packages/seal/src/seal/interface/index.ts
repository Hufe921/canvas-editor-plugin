import type { ImageDisplay } from '@hufe921/canvas-editor'
import type { SealType } from '../enum'

// 插件内置文案（可通过 options.lang 覆盖）
export interface ISealLang {
  title: string
  builtInTab: string
  uploadTab: string
  sealType: string
  roundType: string
  ovalType: string
  unitName: string
  unitNamePlaceholder: string
  caption: string
  captionPlaceholder: string
  code: string
  codePlaceholder: string
  starred: string
  color: string
  size: string
  uploadTip: string
  uploadInvalid: string
  previewTitle: string
  placeMode: string
  pagingMode: string
  fromPage: string
  toPage: string
  totalPages: string
  cancel: string
  startPlace: string
  insertPaging: string
  placeHint: string
  emptyUnitName: string
  noUploadImage: string
}

// 内建印章生成参数
export interface ISealBuildOptions {
  // 印章类型，默认圆形公章
  type?: SealType
  // 单位名称（圆形沿弧均布 / 椭圆上弧）
  unitName?: string
  // 横排印章名称，如：合同专用章
  caption?: string
  // 编码（圆形底部数字行 / 椭圆下弧），如防伪码或税号
  code?: string
  // 圆形公章中心是否绘制五角星，默认 true
  starred?: boolean
  // 印章颜色，默认印泥红
  color?: string
  // 字体，默认宋体系
  fontFamily?: string
  // 圆形为直径 / 椭圆为宽度（px），默认 120 / 150
  size?: number
}

// 生成结果：dataURL 与源图尺寸（SVG 逻辑尺寸即源图像素尺寸）
export interface ISealBuiltImage {
  dataURL: string
  width: number
  height: number
}

// 统一印章图数据（内建生成或上传图片）
export interface ISealImageData {
  // 图片 dataURL（SVG / PNG）
  value: string
  // 显示宽度（页面逻辑 px）
  width: number
  // 显示高度（页面逻辑 px）
  height: number
  // 源图像素宽度（骑缝章按源图像素切分）
  naturalWidth: number
  // 源图像素高度
  naturalHeight: number
}

// 编程式落章参数（executeSealPlace）
export interface ISealPlacePayload {
  value: string
  width: number
  height: number
  // 页码（1 开始）
  pageNo: number
  // 印章左上角页面坐标（逻辑 px，原点为页左上角）
  x: number
  y: number
  // 浮于文字上方（默认）或衬于文字下方
  display?: ImageDisplay
}

// 骑缝章参数（executeSealPaging，重复调用会先清除旧骑缝章再重新插入）
export interface ISealPagingPayload {
  value: string
  // 整枚印章显示宽度（每页片宽 = width / 页数）
  width: number
  height: number
  // 源图像素宽度（切片按源图像素坐标计算）
  naturalWidth: number
  // 源图像素高度，缺省按显示比例推算
  naturalHeight?: number
  // 起始页（1 开始，默认第 1 页）
  fromPageNo?: number
  // 结束页（默认最后一页）
  toPageNo?: number
  // 每页切片右缘距页面右缘的距离，默认 10
  offsetX?: number
  // 纵向位置（印章左上角 y，默认整页垂直居中）
  y?: number
  display?: ImageDisplay
}

// 骑缝章插入结果
export interface ISealPagingResult {
  // 实际插入的页片数量
  count: number
  fromPageNo: number
  toPageNo: number
}

// 落章结果
export interface ISealPlaceResult {
  pageNo: number
  x: number
  y: number
}

// 插件选项
export interface ISealOptions {
  locale?: string
  lang?: Partial<ISealLang>
  // 面板初始生成参数
  defaultBuild?: ISealBuildOptions
  // 普通盖章每次落章后回调
  onPlaced?: (result: ISealPlaceResult) => void
  // 骑缝章插入后回调
  onPagingPlaced?: (result: ISealPagingResult) => void
}
