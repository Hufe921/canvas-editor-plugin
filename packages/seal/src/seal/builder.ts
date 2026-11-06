import { SealType } from './enum'
import type { ISealBuildOptions, ISealBuiltImage } from './interface'
import {
  DEFAULT_OVAL_SIZE,
  DEFAULT_ROUND_SIZE,
  DEFAULT_SEAL_COLOR,
  DEFAULT_SEAL_FONT_FAMILY
} from './constant'

// 转义用户输入，防止破坏 SVG 结构
function escapeXML(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

interface IArcChar {
  char: string
  x: number
  y: number
  rotation: number
}

// 沿椭圆弧逐字符排布（字符按切线方向旋转）。
// 逐字符定位而非 textPath + textLength，规避各内核对 textPath 拉伸支持的差异。
// 椭圆参数方程：P(θ) = (cx + rx·cosθ, cy - ry·sinθ)
// position:
// - top：字符沿上弧从左到右（θ 从 >90° 递减到 <90°），顶部正立、字头朝外
// - bottom：字符沿下弧从左到右（θ 从 <270° 递增到 >270°），底部正立、字头朝内
// 弧形文字排布结果：字符位置与生效字号（长名称收缩后）
interface IArcText {
  placements: IArcChar[]
  fontSize: number
}

function placeArcText(
  text: string,
  cx: number,
  cy: number,
  radiusX: number,
  radiusY: number,
  baseFontSize: number,
  options: { maxSpanDeg: number; position: 'top' | 'bottom'; spacing?: number }
): IArcText {
  const chars = Array.from(text)
  if (!chars.length) return { placements: [], fontSize: baseFontSize }
  const isTop = options.position === 'top'
  // 弧段角度范围：上弧以 90° 为中心，下弧以 -90° 为中心
  const span = (options.maxSpanDeg * Math.PI) / 180
  const center = isTop ? Math.PI / 2 : -Math.PI / 2
  const thetaStart = center - span / 2
  const thetaEnd = center + span / 2
  // 数值积分建立 θ→弧长累积表。椭圆各处弧长半径不同
  // （顶部为 ry、两侧为 rx），等角分布会导致顶部拥挤，按弧长等距才精确
  const STEPS = 240
  const cum: number[] = [0]
  for (let i = 1; i <= STEPS; i++) {
    const mid =
      thetaStart + ((thetaEnd - thetaStart) * (i - 0.5)) / STEPS
    const ds =
      Math.sqrt(
        radiusX * radiusX * Math.sin(mid) ** 2 +
          radiusY * radiusY * Math.cos(mid) ** 2
      ) *
      ((thetaEnd - thetaStart) / STEPS)
    cum.push(cum[i - 1] + ds)
  }
  const totalLength = cum[STEPS]
  // 字符弧长步距由物理字宽决定，超长文本依次降级：
  // 1) 收紧字距（保持原字号，字符仍不重叠）
  // 2) 仍放不下则按可用弧长收缩字号（真实公章对长名称即缩小字号）
  let fontSize = baseFontSize
  let spacing = options.spacing ?? 1.12
  const CLAMP_SPACING = 1.04
  if (fontSize * spacing * chars.length > totalLength) {
    spacing = CLAMP_SPACING
    if (fontSize * spacing * chars.length > totalLength) {
      fontSize = totalLength / (chars.length * spacing)
    }
  }
  const step = fontSize * spacing
  const margin = (totalLength - step * chars.length) / 2
  // 弧长 → θ 反插值
  const thetaAt = (target: number): number => {
    let lo = 0
    let hi = STEPS
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (cum[mid + 1] < target) {
        lo = mid + 1
      } else {
        hi = mid
      }
    }
    const seg = cum[lo + 1] - cum[lo] || 1e-9
    const frac = (target - cum[lo]) / seg
    return thetaStart + ((lo + frac) * (thetaEnd - thetaStart)) / STEPS
  }
  const placements = chars.map((char, index) => {
    // 上弧从左到右 = θ 从 θmax 递减到 θmin；下弧相反
    const arcPos =
      isTop
        ? totalLength - margin - step * index - step / 2
        : margin + step * index + step / 2
    const theta = thetaAt(arcPos)
    const x = cx + radiusX * Math.cos(theta)
    const y = cy - radiusY * Math.sin(theta)
    // 运动方向切线：上弧 = -dP/dθ = (rx·sinθ, ry·cosθ)；下弧 = +dP/dθ = (-rx·sinθ, -ry·cosθ)
    const sign = isTop ? 1 : -1
    const rotation =
      (Math.atan2(
        sign * radiusY * Math.cos(theta),
        sign * radiusX * Math.sin(theta)
      ) *
        180) /
      Math.PI
    return { char, x, y, rotation }
  })
  return { placements, fontSize }
}

// 五角星顶点（顶点朝上）
function starPoints(cx: number, cy: number, radius: number): string {
  const innerRadius = radius * 0.382
  const points: string[] = []
  for (let i = 0; i < 5; i++) {
    const outerAngle = ((-90 + i * 72) * Math.PI) / 180
    points.push(
      `${cx + radius * Math.cos(outerAngle)},${cy + radius * Math.sin(outerAngle)}`
    )
    const innerAngle = ((-90 + i * 72 + 36) * Math.PI) / 180
    points.push(
      `${cx + innerRadius * Math.cos(innerAngle)},${cy + innerRadius * Math.sin(innerAngle)}`
    )
  }
  return points.join(' ')
}

function createTextElement(
  content: string,
  x: number,
  y: number,
  fontSize: number,
  color: string,
  fontFamily: string,
  options?: { rotation?: number; letterSpacing?: number }
): string {
  const escaped = escapeXML(content)
  const spacing = options?.letterSpacing
    ? ` letter-spacing="${options.letterSpacing}"`
    : ''
  const rotate = options?.rotation
    ? ` transform="rotate(${options.rotation} ${x} ${y})"`
    : ''
  return (
    `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central"` +
    ` font-size="${fontSize}" fill="${color}" font-family="${escapeXML(fontFamily)}"` +
    `${spacing}${rotate}>${escaped}</text>`
  )
}

function createArcText(
  arc: IArcText,
  color: string,
  fontFamily: string
): string {
  return arc.placements
    .map(placement =>
      createTextElement(
        placement.char,
        placement.x,
        placement.y,
        arc.fontSize,
        color,
        fontFamily,
        { rotation: placement.rotation }
      )
    )
    .join('')
}

// 圆形单位公章：环形单位名 + 中心五角星 + 横排章名 + 底部编码
function buildRoundSeal(options: ISealBuildOptions): ISealBuiltImage {
  const size = options.size ?? DEFAULT_ROUND_SIZE
  const color = options.color ?? DEFAULT_SEAL_COLOR
  const fontFamily = options.fontFamily ?? DEFAULT_SEAL_FONT_FAMILY
  const cx = size / 2
  const cy = size / 2
  const ringRadius = size / 2 - size * 0.05
  const textRadius = size / 2 - size * 0.135
  const unitName = options.unitName ?? ''
  const caption = options.caption ?? ''
  const code = options.code ?? ''
  const starred = options.starred ?? true

  let body = `<circle cx="${cx}" cy="${cy}" r="${ringRadius}" fill="none" stroke="${color}" stroke-width="${size * 0.042}"/>`

  if (unitName) {
    const fontSize = size * 0.145
    // 有底部文字（章名/编码）时限制跨度，避免弧形字绕到下方与其重叠
    const arc = placeArcText(
      unitName,
      cx,
      cy,
      textRadius,
      textRadius,
      fontSize,
      {
        maxSpanDeg: caption || code ? 210 : 280,
        position: 'top'
      }
    )
    body += createArcText(arc, color, fontFamily)
  }

  if (starred) {
    body += `<polygon points="${starPoints(cx, cy, size * 0.165)}" fill="${color}"/>`
  }

  // 底部文字块（章名 + 编码）：在五角星下沿与底圈内缘之间的带状区域内堆叠，
  // 按所在高度的弦长可用宽度收缩字号，保证端点不顶到内圈、编码不越出底圈
  if (caption || code) {
    const innerRadius = ringRadius - (size * 0.042) / 2
    const GAP = size * 0.02
    const bandTop = cy + (starred ? size * 0.165 : 0) + GAP
    const bandBottom = cy + innerRadius - size * 0.025
    // 所在高度的水平可用半宽（圆内弦长）
    const halfWidthAt = (y: number) => {
      const dy = y - cy
      const t = innerRadius * innerRadius - dy * dy
      return t > 0 ? Math.sqrt(t) : 0
    }
    const capChars = Array.from(caption).length
    const codeChars = Array.from(code).length
    let capFs = size * 0.115
    let capY = 0
    let codeFs = size * 0.072
    let codeY = 0
    if (caption) {
      // 章名：位置与字号互相依赖，迭代收敛
      capY = bandTop + capFs / 2
      for (let i = 0; i < 3; i++) {
        const maxW = halfWidthAt(capY) * 2 - size * 0.05
        capFs = Math.min(size * 0.115, maxW / (capChars * 1.4 - 0.4))
        capY = bandTop + capFs / 2
      }
      body += createTextElement(
        caption,
        cx,
        capY,
        capFs,
        color,
        fontFamily,
        { letterSpacing: capFs * 0.4 }
      )
    }
    if (code) {
      // 编码堆叠在章名下方；无章名时锚定在带状区底部
      const stackTop = caption
        ? capY + capFs / 2 + GAP
        : bandBottom - size * 0.072 * 1.1 - GAP
      for (let i = 0; i < 3; i++) {
        const maxByBottom = (bandBottom - stackTop) / 1.1
        const maxW = halfWidthAt(stackTop + codeFs / 2) * 2 - size * 0.05
        codeFs = Math.min(
          size * 0.072,
          maxW / (codeChars * 0.62),
          maxByBottom
        )
        codeY = stackTop + codeFs / 2
      }
      body += createTextElement(code, cx, codeY, codeFs, color, fontFamily)
    }
  }

  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">` +
    `${body}</svg>`
  return { dataURL: toDataURL(svg), width: size, height: size }
}

// 椭圆章（发票专用章样式）：上弧单位名 + 中部横排章名 + 下弧编码
function buildOvalSeal(options: ISealBuildOptions): ISealBuiltImage {
  const width = options.size ?? DEFAULT_OVAL_SIZE
  const height = Math.round(width * 0.66)
  const color = options.color ?? DEFAULT_SEAL_COLOR
  const fontFamily = options.fontFamily ?? DEFAULT_SEAL_FONT_FAMILY
  const cx = width / 2
  const cy = height / 2
  const radiusX = width / 2 - width * 0.032
  const radiusY = height / 2 - height * 0.1
  const unitName = options.unitName ?? ''
  const caption = options.caption ?? ''
  const code = options.code ?? ''

  let body =
    `<ellipse cx="${cx}" cy="${cy}" rx="${radiusX}" ry="${radiusY}" fill="none"` +
    ` stroke="${color}" stroke-width="${width * 0.03}"/>`

  if (unitName) {
    const fontSize = height * 0.21
    // 弧形字路径需向内收缩：字符中心落在圈线内缘以内，避免压线/穿出
    const strokeW = width * 0.03
    const pad = width * 0.015
    const arc = placeArcText(
      unitName,
      cx,
      cy,
      radiusX - strokeW / 2 - fontSize / 2 - pad,
      radiusY - strokeW / 2 - fontSize / 2 - pad,
      fontSize,
      {
        maxSpanDeg: code ? 180 : 210,
        position: 'top'
      }
    )
    body += createArcText(arc, color, fontFamily)
  }

  if (caption) {
    // 章名按所在高度的椭圆内弦宽收缩字号
    const baseFs = height * 0.24
    const rxInner = radiusX - (width * 0.03) / 2
    const ryInner = radiusY - (width * 0.03) / 2
    const capChars = Array.from(caption).length
    let capFs = baseFs
    const capY = cy + radiusY * 0.26
    for (let i = 0; i < 3; i++) {
      const t = 1 - ((capY - cy) / ryInner) ** 2
      const maxW = t > 0 ? 2 * rxInner * Math.sqrt(t) - width * 0.08 : width * 0.4
      capFs = Math.min(baseFs, maxW / (capChars * 1.3 - 0.3))
    }
    body += createTextElement(
      caption,
      cx,
      capY,
      capFs,
      color,
      fontFamily,
      {
        letterSpacing: capFs * 0.3
      }
    )
  }

  if (code) {
    const fontSize = height * 0.17
    const strokeW = width * 0.03
    const pad = width * 0.015
    const arc = placeArcText(
      code,
      cx,
      cy,
      radiusX - strokeW / 2 - fontSize / 2 - pad,
      radiusY - strokeW / 2 - fontSize / 2 - pad,
      fontSize,
      {
        maxSpanDeg: 180,
        position: 'bottom'
      }
    )
    body += createArcText(arc, color, fontFamily)
  }

  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">` +
    `${body}</svg>`
  return { dataURL: toDataURL(svg), width, height }
}

function toDataURL(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

// 生成印章图片（SVG dataURL，源图像素尺寸与逻辑尺寸一致）
export function buildSealImage(
  options: ISealBuildOptions = {}
): ISealBuiltImage {
  return options.type === SealType.OVAL
    ? buildOvalSeal(options)
    : buildRoundSeal(options)
}
