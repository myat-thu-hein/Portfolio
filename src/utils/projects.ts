import { projectCategories } from '@/data/projects'
import type { ColorTheme, ProjectCategory } from '@/types'

export function categoryTheme(category: ProjectCategory): ColorTheme {
  return projectCategories.find((c) => c.id === category)?.theme ?? 'blue'
}
