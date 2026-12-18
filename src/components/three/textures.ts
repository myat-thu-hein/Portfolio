import { CanvasTexture, Color, SRGBColorSpace } from 'three'
import { brandIcons } from '../ui/techIcons'

/** Site colours (CSS custom properties), read when a scene mounts or the theme changes. */
export function readThemeColors() {
  const css = getComputedStyle(document.documentElement)
  const v = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback
  return {
    accent: new Color(v('--accent', '#3b82f6')),
    accent2: new Color(v('--accent-2', '#06b6d4')),
    fg: v('--fg', '#e5e7eb'),
    fgMuted: v('--fg-muted', '#9ca3af'),
  }
}

/** Brand colours that would vanish on the current background are drawn in a readable neutral instead. */
function readable(hex: string, dark: boolean): string {
  const n = parseInt(hex, 16)
  const lum = (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255
  if (dark && lum < 0.3) return '#e5e7eb'
  if (!dark && lum > 0.82) return '#1f2937'
  return `#${hex}`
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

const cache = new Map<string, CanvasTexture>()

interface IconTextureOptions {
  dark: boolean
  /** Draw a rounded tile behind the icon and the name underneath (skill sphere) */
  withLabel?: boolean
}

/**
 * A texture with a technology's brand icon (from the same data as TechIcon), optionally on a
 * tile with its name. Drawn on a 2D canvas, so no image files or network requests are needed.
 */
export function iconTexture(name: string, { dark, withLabel = false }: IconTextureOptions): CanvasTexture | null {
  const icon = brandIcons[name]
  if (!icon) return null
  const key = `${name}|${dark}|${withLabel}`
  const cached = cache.get(key)
  if (cached) return cached

  const W = 256
  const H = withLabel ? 300 : 256
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  const iconSize = withLabel ? 118 : 200
  const iconTop = withLabel ? 52 : (H - iconSize) / 2

  if (withLabel) {
    roundRect(ctx, 14, 14, W - 28, H - 28, 46)
    ctx.fillStyle = dark ? 'rgba(17, 24, 39, 0.82)' : 'rgba(255, 255, 255, 0.92)'
    ctx.fill()
    ctx.lineWidth = 3
    ctx.strokeStyle = dark ? 'rgba(148, 163, 184, 0.28)' : 'rgba(15, 23, 42, 0.12)'
    ctx.stroke()
  }

  ctx.save()
  ctx.translate((W - iconSize) / 2, iconTop)
  ctx.scale(iconSize / 24, iconSize / 24)
  ctx.fillStyle = readable(icon.hex, dark)
  ctx.fill(new Path2D(icon.path))
  ctx.restore()

  if (withLabel) {
    const label = name.replace(' & command line', '')
    ctx.fillStyle = dark ? '#e5e7eb' : '#1f2937'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    let size = 34
    do {
      ctx.font = `600 ${size}px "Geist Variable", system-ui, sans-serif`
      size -= 2
    } while (ctx.measureText(label).width > W - 52 && size > 18)
    ctx.fillText(label, W / 2, 232)
  }

  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  cache.set(key, texture)
  return texture
}
