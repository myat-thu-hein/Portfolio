import {
  Briefcase,
  Copy,
  Download,
  FolderKanban,
  GraduationCap,
  House,
  Languages,
  Mail,
  Moon,
  Pause,
  Play,
  Sparkles,
  Sun,
  UserRound,
  Award,
  type LucideIcon,
} from 'lucide-react'
import type { ComponentType, SVGProps } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { GitHubIcon, LinkedInIcon } from '@/components/ui/BrandIcons'
import { personalInfo } from '@/data/personalInfo'
import { useMotionPreference } from '@/hooks/useMotionPreference'
import { useTheme } from '@/hooks/useTheme'
import { useI18n } from '@/i18n/context'
import { LANGUAGES } from '@/i18n/languages'
import { visibleProjects, visibleSections, type SectionId } from '@/utils/content'
import { format } from '@/utils/localize'
import { scrollToSection } from '@/utils/scroll'

export type PaletteGroup = 'navigation' | 'actions' | 'projects' | 'preferences' | 'links'

export interface PaletteCommand {
  id: string
  group: PaletteGroup
  label: string
  /** Extra search terms (English, so "cv", "resume", "github" work in every language) */
  keywords: string
  icon: LucideIcon | ComponentType<SVGProps<SVGSVGElement>>
  run: () => void
}

const sectionIcons: Record<SectionId, LucideIcon> = {
  home: House,
  about: UserRound,
  skills: Sparkles,
  projects: FolderKanban,
  education: GraduationCap,
  certifications: Award,
  contact: Mail,
}

const sectionKeywords: Record<SectionId, string> = {
  home: 'home top start hero',
  about: 'about bio profile me',
  skills: 'skills technologies stack tools',
  projects: 'projects work portfolio case studies',
  education: 'education university rangsit degree school',
  certifications: 'certifications certificates credentials',
  contact: 'contact email message hire reach',
}

/** Wait for the palette to close (and unlock page scrolling) before scrolling. */
const afterClose = (task: () => void) => requestAnimationFrame(() => requestAnimationFrame(task))

/**
 * Everything the command palette can do. `copyEmail` reports back so the palette can confirm.
 */
export function usePaletteCommands(onCopied: () => void): PaletteCommand[] {
  const { t, lang, setLang } = useI18n()
  const p = t.palette.items
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { theme, setTheme } = useTheme()
  const motion = useMotionPreference()

  const goTo = (id: SectionId) => {
    if (pathname === '/') afterClose(() => scrollToSection(id))
    else navigate(id === 'home' ? '/' : `/#${id}`)
  }

  const sectionLabels: Record<SectionId, string> = {
    home: p.home,
    about: p.about,
    skills: p.skills,
    projects: p.projects,
    education: p.education,
    certifications: p.certifications,
    contact: p.contact,
  }

  const commands: PaletteCommand[] = visibleSections.map((id) => ({
    id: `go-${id}`,
    group: 'navigation',
    label: sectionLabels[id],
    keywords: sectionKeywords[id],
    icon: sectionIcons[id],
    run: () => goTo(id),
  }))

  commands.push(
    {
      id: 'cv',
      group: 'actions',
      label: p.cv,
      keywords: 'cv resume download pdf',
      icon: Download,
      run: () => {
        const a = document.createElement('a')
        a.href = personalInfo.cv.url
        a.download = personalInfo.cv.fileName
        document.body.appendChild(a)
        a.click()
        a.remove()
      },
    },
    {
      id: 'copy-email',
      group: 'actions',
      label: p.copyEmail,
      keywords: `copy email mail address ${personalInfo.email}`,
      icon: Copy,
      run: () => {
        void navigator.clipboard?.writeText(personalInfo.email).then(onCopied, () => {})
      },
    },
  )

  // Each project opens its case study when it has one, otherwise its live demo (or repository).
  for (const project of visibleProjects) {
    const external = project.links.demo ?? project.links.github
    if (!project.caseStudy && !external) continue
    commands.push({
      id: `project-${project.slug}`,
      group: 'projects',
      label: format(project.caseStudy ? p.project : project.links.demo ? p.projectDemo : p.projectRepo, { title: project.title }),
      keywords: `project ${project.technologies.join(' ')}`,
      icon: Briefcase,
      run: () =>
        project.caseStudy
          ? navigate(`/projects/${project.slug}`, { viewTransition: true })
          : window.open(external, '_blank', 'noopener,noreferrer'),
    })
  }

  commands.push(
    {
      id: 'theme',
      group: 'preferences',
      label: theme === 'dark' ? p.themeLight : p.themeDark,
      keywords: 'theme dark light mode appearance colour color',
      icon: theme === 'dark' ? Sun : Moon,
      run: () => setTheme(theme === 'dark' ? 'light' : 'dark'),
    },
  )
  if (!motion.systemReduced) {
    commands.push({
      id: 'motion',
      group: 'preferences',
      label: motion.paused ? p.motionPlay : p.motionPause,
      keywords: 'animation motion pause play reduce',
      icon: motion.paused ? Play : Pause,
      run: () => motion.setPaused(!motion.paused),
    })
  }
  for (const option of LANGUAGES.filter((l) => l.code !== lang)) {
    commands.push({
      id: `lang-${option.code}`,
      group: 'preferences',
      label: format(p.language, { language: option.nativeName }),
      keywords: `language translate ${option.englishName} ${option.short}`,
      icon: Languages,
      run: () => setLang(option.code),
    })
  }

  commands.push(
    {
      id: 'github',
      group: 'links',
      label: p.github,
      keywords: 'github code repositories source',
      icon: GitHubIcon,
      run: () => window.open(personalInfo.social.github.url, '_blank', 'noopener,noreferrer'),
    },
    {
      id: 'linkedin',
      group: 'links',
      label: p.linkedin,
      keywords: 'linkedin network profile',
      icon: LinkedInIcon,
      run: () => window.open(personalInfo.social.linkedin.url, '_blank', 'noopener,noreferrer'),
    },
  )

  return commands
}
