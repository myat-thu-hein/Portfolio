import { Mail, type LucideIcon } from 'lucide-react'
import type { ComponentType, SVGProps } from 'react'
import { GitHubIcon, LinkedInIcon } from '@/components/ui/BrandIcons'
import { personalInfo } from '@/data/personalInfo'
import { useI18n } from '@/i18n/context'

export interface SocialLink {
  key: 'github' | 'linkedin' | 'email'
  label: string
  /** Short display value (handle or address) */
  handle: string
  href: string
  icon: LucideIcon | ComponentType<SVGProps<SVGSVGElement>>
  /** Opens in a new tab */
  external: boolean
}

/** GitHub, LinkedIn and email links from personalInfo — shared by the menu, Contact and Footer. */
export function useSocialLinks(): SocialLink[] {
  const { t } = useI18n()
  const { email, social } = personalInfo
  return [
    { key: 'github', label: t.contact.methods.github, handle: social.github.handle, href: social.github.url, icon: GitHubIcon, external: true },
    { key: 'linkedin', label: t.contact.methods.linkedin, handle: social.linkedin.handle, href: social.linkedin.url, icon: LinkedInIcon, external: true },
    { key: 'email', label: t.contact.methods.email, handle: email, href: `mailto:${email}`, icon: Mail, external: false },
  ]
}
