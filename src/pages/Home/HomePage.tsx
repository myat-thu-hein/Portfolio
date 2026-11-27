import { useEffect, type ComponentType } from 'react'
import { About } from '@/components/About/About'
import { Certifications } from '@/components/Certifications/Certifications'
import { Contact } from '@/components/Contact/Contact'
import { Education } from '@/components/Education/Education'
import { Hero } from '@/components/Hero/Hero'
import { Projects } from '@/components/Projects/Projects'
import { Skills } from '@/components/Skills/Skills'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useI18n } from '@/i18n/context'
import { caseStudyProjects, visibleSections, type SectionId } from '@/utils/content'
import { preloadProjectDetails, preloadWhenIdle } from '@/utils/preload'

/** Section components in page order. Which ones render is decided by `visibleSections`. */
const SECTIONS: Record<SectionId, ComponentType> = {
  home: Hero,
  about: About,
  skills: Skills,
  projects: Projects,
  education: Education,
  certifications: Certifications,
  contact: Contact,
}

export default function HomePage() {
  const { t } = useI18n()
  useDocumentTitle(t.meta.title)
  // Fetch the case-study page code in the background once the home page has settled (if there are any case studies).
  useEffect(() => {
    if (caseStudyProjects.length > 0) preloadWhenIdle(preloadProjectDetails)
  }, [])

  return (
    <>
      {visibleSections.map((id) => {
        const SectionComponent = SECTIONS[id]
        return <SectionComponent key={id} />
      })}
    </>
  )
}
