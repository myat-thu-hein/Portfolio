/**
 * URL of a file in the /public folder. Vite serves public/ at the site root, so
 * 'public/images/a.png', '/public/images/a.png' and 'images/a.png' all become '/images/a.png'.
 * Full URLs (https://…) are returned unchanged.
 */
export function publicAsset(path: string): string {
  const value = path.trim()
  if (/^([a-z]+:)?\/\//i.test(value) || value.startsWith('data:')) return value
  return '/' + value.replace(/^\.?\/+/, '').replace(/^public\//, '')
}

/** Same as publicAsset, for every URL in a srcset ('a.webp 640w, b.webp 1280w'). */
export function publicSrcSet(srcSet: string): string {
  return srcSet
    .split(',')
    .map((entry) => {
      const [url, ...descriptor] = entry.trim().split(/\s+/)
      return [publicAsset(url), ...descriptor].join(' ')
    })
    .join(', ')
}
