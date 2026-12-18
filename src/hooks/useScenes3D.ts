import { useState } from 'react'

let enabled: boolean | undefined

/**
 * Whether the WebGL (3D) scenes should run at all: the browser can create a WebGL context and
 * the visitor hasn't asked to save data (the 3D library is a large download). Checked once.
 * When false, the page uses its 2D layouts instead.
 */
function scenes3DEnabled(): boolean {
  if (enabled !== undefined) return enabled
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  if (connection?.saveData) return (enabled = false)
  try {
    const canvas = document.createElement('canvas')
    enabled = Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'))
  } catch {
    enabled = false
  }
  return enabled
}

export function useScenes3D(): boolean {
  const [value] = useState(scenes3DEnabled)
  return value
}
