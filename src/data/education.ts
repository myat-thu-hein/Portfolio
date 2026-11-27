/* ==================================================================
   EDUCATION
   Your degree programme. The university, major, year and graduation
   year come from src/data/personalInfo.ts, so they stay in sync with
   the rest of the site and the CV.
   ================================================================== */
import type { EducationEntry } from '@/types'
import { personalInfo } from './personalInfo'

export const education: EducationEntry[] = [
  {
    // Current programme — kept in sync with src/data/personalInfo.ts
    institution: personalInfo.university,
    degree: personalInfo.major,
    status: 'studying',
    currentYear: personalInfo.academicYear,
    totalYears: 4,
    expectedGraduation: personalInfo.expectedGraduation,
    location: { en: 'Pathum Thani, Thailand', th: 'ปทุมธานี ประเทศไทย', ja: 'タイ・パトゥムターニー県', my: 'Pathum Thani၊ ထိုင်းနိုင်ငံ' },
    website: 'https://www.rsu.ac.th',
  },
]
