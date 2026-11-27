import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useI18n } from '@/i18n/context'

export default function NotFoundPage() {
  const { t } = useI18n()
  useDocumentTitle(t.meta.notFoundTitle)

  return (
    <section aria-labelledby="not-found-title" className="relative isolate grid min-h-[80svh] place-items-center overflow-hidden px-4 pt-24 text-center">
      <div aria-hidden className="bg-grid mask-fade-radial absolute inset-0 -z-10" />
      <div>
        <p className="text-gradient font-mono text-7xl font-bold sm:text-8xl">404</p>
        <h1 id="not-found-title" className="mt-6 text-2xl font-semibold text-fg sm:text-3xl">
          {t.notFound.title}
        </h1>
        <p className="mx-auto mt-3 max-w-md text-fg-muted">{t.notFound.text}</p>
        <Link to="/" className={buttonStyles({ variant: 'primary', className: 'mt-8' })}>
          <ArrowLeft aria-hidden className="size-4" />
          {t.notFound.home}
        </Link>
      </div>
    </section>
  )
}
