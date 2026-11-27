import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
// Burmese + Thai faces are declared up front (tiny CSS, unicode-range) so language names
// such as "မြန်မာ" and "ไทย" render correctly everywhere. Font files download only when
// those characters actually appear. Japanese is loaded on demand (see LanguageProvider).
import '@fontsource/noto-sans-myanmar/myanmar-400.css'
import '@fontsource/noto-sans-myanmar/myanmar-500.css'
import '@fontsource/noto-sans-myanmar/myanmar-600.css'
import '@fontsource/noto-sans-myanmar/myanmar-700.css'
import '@fontsource-variable/noto-sans-thai'
import './styles/globals.css'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

// Navigating again while a page transition (View Transitions API) is still running makes the
// browser skip it and reject its promise. The router does not catch that rejection; it is not
// an error, so keep it out of the console.
window.addEventListener('unhandledrejection', (event) => {
  const reason = event.reason as { name?: string; message?: string } | undefined
  if (reason?.name === 'AbortError' && /transition was skipped/i.test(reason.message ?? '')) event.preventDefault()
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
