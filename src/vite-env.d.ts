/* Environment variables available to the app (see .env.example). */
interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string
  readonly VITE_FORMSUBMIT_ID?: string
  readonly VITE_WEB3FORMS_ACCESS_KEY?: string
  readonly VITE_CONTACT_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
