import type { ISealLang } from '../interface'

export const PLUGIN_PREFIX = 'ce-seal'

export const DEFAULT_LOCALE = 'zhCN'

// 印泥红
export const DEFAULT_SEAL_COLOR = '#cf2b1d'

// 公章字体：宋体系
export const DEFAULT_SEAL_FONT_FAMILY =
  '"SimSun", "STSong", "Songti SC", "NSimSun", serif'

// 圆形公章默认直径 / 椭圆章默认宽（页面逻辑 px）
export const DEFAULT_ROUND_SIZE = 120
export const DEFAULT_OVAL_SIZE = 150

// 骑缝章切片右缘距页面右缘的默认距离
export const DEFAULT_PAGING_OFFSET_X = 10

// 上传印章默认显示宽（原图更大时按比例缩放到该宽度）
export const DEFAULT_UPLOAD_WIDTH = 140

export const PLUGIN_LANG_MAP: Record<string, ISealLang> = {
  zhCN: {
    title: '盖章',
    builtInTab: '内建印章',
    uploadTab: '上传印章',
    sealType: '印章类型',
    roundType: '圆形公章',
    ovalType: '椭圆章',
    unitName: '单位名称',
    unitNamePlaceholder: '如：华飞科技有限公司',
    caption: '印章名称',
    captionPlaceholder: '如：合同专用章',
    code: '编码',
    codePlaceholder: '选填，如防伪码或税号',
    starred: '五角星',
    color: '颜色',
    size: '尺寸(px)',
    uploadTip: '请选择透明背景的印章图片（推荐 PNG）',
    uploadInvalid: '图片加载失败，请更换图片',
    previewTitle: '预览',
    placeMode: '普通盖章',
    pagingMode: '骑缝章',
    fromPage: '起始页',
    toPage: '结束页',
    totalPages: '共 {n} 页',
    cancel: '取消',
    startPlace: '开始盖章',
    insertPaging: '插入骑缝章',
    placeHint: '点击文档任意位置盖章，按 Esc 或右键结束',
    emptyUnitName: '请填写单位名称',
    noUploadImage: '请先上传印章图片'
  },
  en: {
    title: 'Seal',
    builtInTab: 'Built-in',
    uploadTab: 'Upload',
    sealType: 'Seal Type',
    roundType: 'Round',
    ovalType: 'Oval',
    unitName: 'Organization',
    unitNamePlaceholder: 'e.g. Hufe Technology Co., Ltd.',
    caption: 'Caption',
    captionPlaceholder: 'e.g. Contract Seal',
    code: 'Code',
    codePlaceholder: 'Optional, e.g. anti-fake code',
    starred: 'Star',
    color: 'Color',
    size: 'Size(px)',
    uploadTip: 'Choose a seal image with transparent background (PNG recommended)',
    uploadInvalid: 'Failed to load image, please try another one',
    previewTitle: 'Preview',
    placeMode: 'Place',
    pagingMode: 'Paging',
    fromPage: 'From Page',
    toPage: 'To Page',
    totalPages: '{n} pages in total',
    cancel: 'Cancel',
    startPlace: 'Start Placing',
    insertPaging: 'Insert Paging Seal',
    placeHint: 'Click anywhere in the document to place, press Esc or right-click to finish',
    emptyUnitName: 'Please enter the organization name',
    noUploadImage: 'Please upload a seal image first'
  }
}
