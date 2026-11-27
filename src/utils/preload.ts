/**
 * Loads the case-study page code ahead of time (on hover/focus of a project, or when the
 * browser is idle) so opening a project — and its page transition — is instant.
 * The router's lazy route imports the same module, so it is downloaded only once.
 */
export const loadProjectDetails = () => import('@/pages/ProjectDetails/ProjectDetailsPage')

export function preloadProjectDetails() {
  void loadProjectDetails().catch(() => {
    /* retried on navigation */
  })
}

export function preloadWhenIdle(task: () => void) {
  // Safari has no requestIdleCallback.
  if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(task, { timeout: 4000 })
  else setTimeout(task, 2500)
}

/** view-transition-name shared by a project's card cover and its case-study cover. */
export const projectCoverTransition = (slug: string) => `project-cover-${slug}`
