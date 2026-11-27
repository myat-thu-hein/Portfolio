/* ==================================================================
   SITE CONFIGURATION
   ================================================================== */

export const siteConfig = {
  /**
   * Show placeholder projects / certifications / education items.
   * Set to false before sharing the site with recruiters if you have not
   * replaced them yet — placeholder entries are then hidden, and empty
   * sections disappear from the page and the menu.
   */
  showPlaceholders: true,

  /** Year shown in the footer copyright notice. */
  copyrightYear: 2026,

  /**
   * Contact form delivery (see src/utils/contactService.ts). Works out of the box:
   * without any variables, messages go through FormSubmit (https://formsubmit.co) to
   * the email in personalInfo.ts — after a ONE-TIME activation click in the email
   * FormSubmit sends on the first submission.
   *
   * Optional, in `.env.local` or your hosting provider's environment variables:
   *   VITE_FORMSUBMIT_ID=<random alias>                    → hides your address (FormSubmit gives it to you after activation)
   *   VITE_WEB3FORMS_ACCESS_KEY=xxxxxxxx-xxxx-…           → use Web3Forms instead
   *   VITE_CONTACT_ENDPOINT=https://formspree.io/f/xxxxxx  → use Formspree, Getform, or your own API instead
   */
  contact: {
    formSubmitId: import.meta.env.VITE_FORMSUBMIT_ID,
    web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY,
    endpoint: import.meta.env.VITE_CONTACT_ENDPOINT,
  },
}
