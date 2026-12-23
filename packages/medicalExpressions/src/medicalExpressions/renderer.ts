import katex from 'katex'
import katexCSS from 'katex/dist/katex.min.css?inline'
import { DEFAULT_EXPRESSION_FONT_SIZE } from './constant'
import type { MedicalExpressionLayout } from './interface'

const KATEX_STYLE_ELEMENT_ID = 'canvas-editor-plugin-medical-expressions-katex-style'

interface IRenderedExpression {
  value: string
  width: number
  height: number
  fontSize: number
}

interface IMedicalExpressionRenderOptions {
  fontSize?: number
  maxWidth?: number
}

interface IExpressionSize {
  width: number
  height: number
}

// 剔除 woff/truetype，仅保留体积更小的 woff2 字体
const katexWoff2CSS = katexCSS.replace(
  /,?\s*url\([^)]*\)\s*format\(['"](?:woff|truetype)['"]\)/g,
  ''
)

function injectKatexStyle() {
  if (document.getElementById(KATEX_STYLE_ELEMENT_ID)) return
  const style = document.createElement('style')
  style.id = KATEX_STYLE_ELEMENT_ID
  style.textContent = katexWoff2CSS
  document.head.appendChild(style)
}

let fontEmbeddedCSSPromise: Promise<string> | null = null

async function convertURLToDataURI(url: string): Promise<string> {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`字体加载失败：${response.status}`)
  const blob = await response.blob()
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = reject
    reader.readAsDataURL(blob)
  })
}

// SVG 图片无法读取外部字体，需把 KaTeX 字体内嵌到 SVG 样式中
function getFontEmbeddedCSS(): Promise<string> {
  if (!fontEmbeddedCSSPromise) {
    fontEmbeddedCSSPromise = (async () => {
      const urlReg = /url\((['"]?)(?!data:)([^'")]+)\1\)/g
      const urlList = [...katexWoff2CSS.matchAll(urlReg)].map(match => match[2])
      const dataURIList = await Promise.all(urlList.map(convertURLToDataURI))
      return katexWoff2CSS.replace(urlReg, () => `url(${dataURIList.shift()})`)
    })().catch(error => {
      fontEmbeddedCSSPromise = null
      throw error
    })
  }
  return fontEmbeddedCSSPromise
}

let fontsLoadedPromise: Promise<unknown> | null = null
function loadKatexFonts(): Promise<unknown> {
  if (!fontsLoadedPromise) {
    const loadList: Promise<unknown>[] = []
    document.fonts.forEach(fontFace => {
      loadList.push(fontFace.load().catch(() => null))
    })
    fontsLoadedPromise = Promise.all(loadList)
  }
  return fontsLoadedPromise
}

async function measureExpression(
  html: string,
  fontSize: number
): Promise<IExpressionSize> {
  injectKatexStyle()
  const container = document.createElement('div')
  container.style.cssText =
    'position:fixed;top:0;left:0;visibility:hidden;pointer-events:none;z-index:-1;'
  const wrapper = document.createElement('div')
  wrapper.style.cssText = `display:inline-block;font-size:${fontSize}px;`
  wrapper.innerHTML = html
  container.appendChild(wrapper)
  document.body.appendChild(container)
  try {
    await loadKatexFonts()
    const rect = wrapper.getBoundingClientRect()
    return {
      width: Math.max(Math.ceil(rect.width), 1),
      height: Math.max(Math.ceil(rect.height), 1)
    }
  } finally {
    container.remove()
  }
}

function buildExpressionSVG(
  latex: string,
  html: string,
  css: string,
  size: IExpressionSize,
  layout: MedicalExpressionLayout,
  fontSize: number
): string {
  const diagonalLines =
    layout === 'diagonal'
      ? '<g stroke="#000" stroke-width="1.2"><line x1="4%" y1="4%" x2="96%" y2="96%"/><line x1="4%" y1="96%" x2="96%" y2="4%"/></g>'
      : ''
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" data-latex="${encodeURIComponent(
      latex
    )}" width="${size.width}" height="${size.height}">` +
    diagonalLines +
    `<foreignObject width="100%" height="100%">` +
    `<div xmlns="http://www.w3.org/1999/xhtml">` +
    `<style>${css}</style>` +
    `<div style="font-size:${fontSize}px">${html}</div>` +
    `</div>` +
    `</foreignObject>` +
    `</svg>`
  )
}

export async function renderMedicalExpression(
  latex: string,
  layout: MedicalExpressionLayout = 'grid',
  options: IMedicalExpressionRenderOptions = {}
): Promise<IRenderedExpression> {
  const html = katex.renderToString(latex, {
    throwOnError: true,
    output: 'html',
    displayMode: false
  })
  let fontSize =
    options.fontSize && Number.isFinite(options.fontSize) && options.fontSize > 0
      ? options.fontSize
      : DEFAULT_EXPRESSION_FONT_SIZE
  const maxWidth =
    options.maxWidth && Number.isFinite(options.maxWidth) && options.maxWidth > 0
      ? options.maxWidth
      : null
  let size = await measureExpression(html, fontSize)
  // 字号决定公式基础尺寸；区域不足时缩小字号，宽高等比变化。
  // 尺寸向上取整后可能仍超出 1px，因此继续校正，避免编辑器二次缩放。
  for (
    let attempt = 0;
    maxWidth && size.width > maxWidth && attempt < 3;
    attempt++
  ) {
    const nextFontSize = Math.max((fontSize * maxWidth) / size.width, 1)
    if (nextFontSize === fontSize) break
    fontSize = nextFontSize
    size = await measureExpression(html, fontSize)
  }
  const css = await getFontEmbeddedCSS()
  const svg = buildExpressionSVG(latex, html, css, size, layout, fontSize)
  return {
    value: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`,
    ...size,
    fontSize
  }
}
