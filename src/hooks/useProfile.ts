import { personalInfo } from '@/data/personalInfo'
import { useI18n } from '@/i18n/context'
import type { Dictionary } from '@/i18n/locales/en'
import { format } from '@/utils/localize'

/** "Third Year", "ชั้นปีที่ 3", "3年生" … for a 1-based academic year. */
export function academicYearLabel(t: Dictionary, year: number): string {
  return t.common.academicYears[year - 1] ?? String(year)
}

/**
 * Academic facts from src/data/personalInfo.ts, resolved for the active language.
 * Every section that shows these facts reads them from here, so editing the data
 * file updates the whole site.
 */
export function useProfile() {
  const { t, l, n } = useI18n()
  const graduationYear = n(personalInfo.expectedGraduation)
  const location = l(personalInfo.location)

  return {
    university: l(personalInfo.university),
    major: l(personalInfo.major),
    degree: l(personalInfo.degree),
    academicYear: academicYearLabel(t, personalInfo.academicYear),
    location,
    seeking: l(personalInfo.seeking),
    availability: l(personalInfo.internshipAvailability),
    /** e.g. "Burmese (Native) · English (Intermediate) · Thai (Conversational)" */
    languages: personalInfo.languages.map((lang) => `${l(lang.name)} (${l(lang.level)})`).join(' · '),
    /** e.g. "Graduating 2028" */
    graduatingIn: format(t.hero.facts.graduation, { year: graduationYear }),
    /** e.g. "2028 (expected)" */
    graduationExpected: format(t.about.values.graduation, { year: graduationYear }),
    /** e.g. "Based in Thailand" */
    basedIn: format(t.hero.facts.location, { location }),
  }
}
