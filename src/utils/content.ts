/* Helpers that apply the `showPlaceholders` switch from src/data/site.ts. */
import { certifications } from '@/data/certifications'
import { projects } from '@/data/projects'
import { siteConfig } from '@/data/site'
import type { Certification, Project, ProjectCaseStudy } from '@/types'

const keep = <T extends { isPlaceholder?: boolean }>(item: T) => siteConfig.showPlaceholders || !item.isPlaceholder

export const visibleProjects: Project[] = projects.filter(keep)

export type CaseStudyProject = Project & { caseStudy: ProjectCaseStudy }

/** Projects that have a case-study page at /projects/<slug>. */
export const caseStudyProjects: CaseStudyProject[] = visibleProjects.filter((p): p is CaseStudyProject => Boolean(p.caseStudy))

export const visibleCertifications: Certification[] = certifications.filter(keep)

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'education', 'certifications', 'contact'] as const
export type SectionId = (typeof SECTION_IDS)[number]

/** Sections that actually render, in page order (empty optional sections are hidden).
    HomePage, the navbar, the mobile menu and the footer all read this list. */
export const visibleSections: SectionId[] = SECTION_IDS.filter((id) => {
  if (id === 'certifications') return visibleCertifications.length > 0
  if (id === 'projects') return visibleProjects.length > 0
  return true
})

/** Sections listed in the navigation menus (everything except the hero, which the logo links to). */
export const navSections: SectionId[] = visibleSections.filter((id) => id !== 'home')

/** "01", "02" … numbering that stays correct when optional sections are hidden. */
export function sectionIndex(id: SectionId): string {
  return String(visibleSections.indexOf(id)).padStart(2, '0')
}
