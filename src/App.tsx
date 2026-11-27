import { LazyMotion, MotionConfig } from 'motion/react'
import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter, Outlet, RouterProvider, ScrollRestoration } from 'react-router-dom'
import { CommandPaletteProvider } from '@/components/CommandPalette/CommandPaletteProvider'
import { Footer } from '@/components/Footer/Footer'
import { Navbar } from '@/components/Navbar/Navbar'
import { BackToTop } from '@/components/ui/BackToTop'
import { CursorGlow } from '@/components/ui/CursorGlow'
import { useI18n } from '@/i18n/context'
import { LanguageProvider } from '@/i18n/LanguageProvider'
import { useMotionPreference } from '@/hooks/useMotionPreference'
import { MotionPreferenceProvider } from '@/providers/MotionPreferenceProvider'
import { ThemeProvider } from '@/providers/ThemeProvider'
import HomePage from '@/pages/Home/HomePage'
import { loadProjectDetails } from '@/utils/preload'

const NotFoundPage = lazy(() => import('@/pages/NotFound/NotFoundPage'))

const loadMotionFeatures = () => import('@/utils/motionFeatures').then((mod) => mod.default)

function PageFallback() {
  return <div className="min-h-[70svh]" aria-busy="true" />
}

function Layout() {
  const { t } = useI18n()
  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-3 z-[60] -translate-y-20 rounded-xl bg-accent-solid px-4 py-2.5 text-sm font-medium text-white shadow-lift transition-transform focus:translate-y-0"
      >
        {t.a11y.skipToContent}
      </a>
      <CommandPaletteProvider>
        <CursorGlow />
        <Navbar />
        <main id="main" tabIndex={-1} className="outline-none">
          <Suspense fallback={<PageFallback />}>
            <Outlet />
          </Suspense>
        </main>
        <Footer />
        <BackToTop />
      </CommandPaletteProvider>
      {/* The first page load always has key "default"; include the URL so a deep link
          such as /#contact is not overridden by a position saved for another page. */}
      <ScrollRestoration getKey={(location) => (location.key === 'default' ? `default:${location.pathname}${location.hash}` : location.key)} />
    </>
  )
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    HydrateFallback: PageFallback,
    children: [
      { path: '/', element: <HomePage /> },
      {
        path: '/projects/:slug',
        // Router-level lazy loading: the code is loaded *before* navigating, so page
        // transitions (card cover → case-study cover) never capture a loading state.
        lazy: () => loadProjectDetails().then((module) => ({ Component: module.default })),
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

/** Motion (the animation library) follows both the OS setting and the on-site pause control. */
function MotionSettings({ children }: { children: ReactNode }) {
  const { paused } = useMotionPreference()
  return (
    <MotionConfig reducedMotion={paused ? 'always' : 'user'}>
      <LazyMotion features={loadMotionFeatures} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <MotionPreferenceProvider>
          <MotionSettings>
            <RouterProvider router={router} />
          </MotionSettings>
        </MotionPreferenceProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}
