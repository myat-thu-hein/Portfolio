# Myat Thu Hein — Personal Portfolio

A responsive portfolio for internship applications in Thailand, built with **React 19, TypeScript, Tailwind CSS v4, Vite, Motion and Lucide**.

- Seven sections: Hero, About, Skills, Projects, Education, Certifications and Contact.
- Professional interests: **Full-Stack Software Developer, UI/UX Designer and IT Support Specialist**, with **Cloud Computing shown as "currently learning"** (never as experience).
- Four real projects (DocChat, AI Interview Coach, ShopShare, SmartPOS) with Live Demo and GitHub buttons, and six certifications (Google, Edureka, Cisco Networking Academy).
- A one-page CV generated from the same data as the website (`npm run cv`), downloadable in one click.
- Interactive touches: an animated hero with typing roles, 3D-tilt project cards and a <kbd>Ctrl</kbd>/<kbd>⌘</kbd>+<kbd>K</kbd> command palette. See [Interactive features](#interactive-features).
- Four interface languages: **English, Burmese (မြန်မာ), Thai (ไทย) and Japanese (日本語)**.
- **Dark and light mode** (dark by default). The chosen theme and language are remembered.
- Sticky navigation that highlights the current section, smooth scrolling, and a mobile menu.
- A working contact form: validation, loading, success and error states. Messages are emailed through FormSubmit with no API key; it needs a one-time activation click (see [Contact form](#contact-form)).
- Accessible: semantic HTML, keyboard support, a skip link, focus management, honours reduced-motion settings, and passes axe WCAG 2.2 AA checks.
- SEO: meta tags, Open Graph image, structured data (JSON-LD), and `robots.txt`/`sitemap.xml` generated at build time.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
```

| Command             | What it does                                                         |
| ------------------- | -------------------------------------------------------------------- |
| `npm run dev`       | Start the local dev server                                           |
| `npm run build`     | Type-check and build to `dist/`                                      |
| `npm run preview`   | Serve the production build locally                                   |
| `npm run lint`      | Lint with oxlint                                                     |
| `npm run images`    | Re-generate the optimised profile photo (AVIF/WebP/JPEG)             |
| `npm run cv`        | Re-generate the CV PDF and the social-preview image from `src/data`  |

Requires Node.js 20.19+ (22 recommended).

---

## Interactive features

| Feature | Where | Notes |
| --- | --- | --- |
| **Typing roles** | Hero | Cycles `typedRoles` from `personalInfo.ts`. Screen readers hear the full list once. |
| **Animated intro** | Hero | The name rises letter by letter, headline lines slide in, and the middle line carries a slowly drifting gradient. |
| **Interests + "currently learning"** | Hero | The three professional interests link to their Skills cards. Cloud Computing has its own dashed "Currently learning" chip. |
| **Particle network + pointer light** | Hero background | Canvas 2D, about 30 fps, pauses off-screen and in background tabs, and is a still image on touch devices. The grid lights up around the mouse, and the floating tech icons move at different depths. |
| **Project cards** | Projects | Subtle 3D tilt (mouse only), cursor-following border glow, staggered tag lift and image zoom. Clicking the screenshot opens the live demo. |
| **Scroll effects** | Everywhere | Section and card reveals, heading lines that draw in, a timeline rail that fills as you scroll through Education, gentle parallax, and a light that sweeps along section borders. |
| **Command palette** | <kbd>Ctrl</kbd>+<kbd>K</kbd> / <kbd>⌘</kbd>+<kbd>K</kbd> | Keyboard shortcut only (no navbar button). Go to any section, download the CV, copy the email, open a project's live demo, switch theme / language / animations, open GitHub and LinkedIn. ARIA combobox. |
| **Theme switch** | Navbar, mobile menu, palette | Circular reveal from the button you pressed (View Transitions API), a colour fade elsewhere, and instant with reduced motion. |
| **Cursor glow, back-to-top** | Desktop / everywhere | The glow never replaces the cursor and is off on touch devices. The floating back-to-top button hides over the footer. |

**Accessibility & motion.** Everything works by keyboard. The site honours the OS "reduce motion" setting, and there is also an on-site **Pause animations** control (in the hero and the palette; WCAG 2.2.2), remembered between visits. Paused or reduced: typing becomes a static list, the particles freeze, and looping effects stop. Entrance transitions still finish, so no content is ever hidden.

**Performance.** The initial JavaScript is about 220 KB gzip (app + React/router + animation features). Project screenshots are 15–55 KB WebP files that load lazily, with a sharper version for high-density screens. The hero photo is preloaded and is the Largest Contentful Paint element. Pausing animations brings idle CPU to zero.

---

## Updating your content

All personal content lives in **`src/data/`**, so you never need to touch the components.

| File                         | What to edit                                                                     |
| ---------------------------- | -------------------------------------------------------------------------------- |
| `src/data/personalInfo.ts`   | Name, roles, currently learning, university, major, academic year, graduation year, location, email, GitHub/LinkedIn, CV (incl. CV summary), photo, headline, intro, bio |
| `src/data/skills.ts`         | Skill categories (one per interest, plus `learning: true` for Cloud Computing)   |
| `src/data/projects.ts`       | Project cards: name, description, technologies, GitHub/demo links, thumbnail     |
| `src/data/education.ts`      | Degree programme (university, major and years come from `personalInfo.ts`)       |
| `src/data/certifications.ts` | Certifications you hold                                                          |
| `src/data/strengths.ts`      | The "How I work" professional strengths                                          |
| `src/data/site.ts`           | `showPlaceholders` switch, footer copyright year, contact-form settings          |

**Each fact lives in one place.** For example, `academicYear: 3` in `personalInfo.ts` becomes "Third Year" / "ชั้นปีที่ 3" / "3年生" / "တတိယနှစ်" in the About card, the Education section and the CV. Change it to `4` and the whole site updates, including the degree-progress tracker. The education timeline reads the university, major and years from the same file.

### Placeholders — replace before applying

The site doesn't invent projects, certifications or coursework. Wherever content is still missing there is a **clearly labelled placeholder** (amber "Placeholder" badge), so you can see the layout:

- none at the moment (projects, certifications and education are all real content)

If you ever add placeholders and want to share the site before replacing them, set `showPlaceholders: false` in `src/data/site.ts`. Placeholder entries are then hidden, and sections with nothing left in them (and their menu links) disappear.

### Skills

Each card in `src/data/skills.ts` is one professional interest (Full-Stack Development, UI/UX Design, IT Support). The Cloud Computing card has `learning: true`, so it is drawn with a dashed border and a **Currently learning** label, never as experience. When you have used cloud services in a real project, remove `learning: true` (or move those skills into another card). There are no percentage bars.

### Images (certificates, project screenshots)

Put image files in `public/images/…` and reference them **without** `public` in the path: the file `public/images/certifications/UXDesign.webp` is written as `image: '/images/certifications/UXDesign.webp'`. Vite publishes the `public` folder at the root of the site. File names are case-sensitive on Vercel (`UXDesign.webp` ≠ `uxdesign.webp`). The build checks every certification and project image and stops with a clear message if a file is missing, so a broken image can't be deployed. WebP files around 900px wide keep the page fast (the six certificates are about 40 KB each).

### Projects

`src/data/projects.ts` holds the projects (currently four). Each can have a short one-line `cvSummary`, which the CV uses instead of the longer website description so the CV stays on one page. Their descriptions and technologies come from each repository's README. Each card shows the name, a short description, the technologies (the first 6, then "+N"), a **GitHub** button and a **Live Demo** button. A button only appears when its link is set.

- **Thumbnails** are 16:10 screenshots from each repository's `docs/screenshots/`, saved as `public/images/projects/<slug>-640.webp` and `-1280.webp`. To replace one, save new files with the same names (or change the paths in `projects.ts`). Without a thumbnail, a cover is generated.
- **Case studies (optional):** add a `caseStudy` object to a project (see `ProjectCaseStudy` in `src/types/index.ts`). That project then gets a **Case study** button and a page at `/projects/<slug>`, and is added to the sitemap.

### Replacing the photo

Overwrite `scripts/source-images/profile.jpg` (portrait, ideally 4:5, at least 1000 px wide) and run `npm run images`. This regenerates the AVIF, WebP and JPEG files in `public/images/profile/`. They live in `public/` with fixed names so `index.html` can preload the photo before the JavaScript loads, which makes the page appear faster.

### The CV

`public/cv/Myat-Thu-Hein-CV.pdf` is an A4 CV **generated from the same data as the website**, so the CV and the site never disagree. The navbar, hero, mobile menu and command palette all download it in one click.

The same command also writes **`public/cv/Myat-Thu-Hein-CV.docx`**, a Word version with identical content, for applications that ask for a .docx or when you want to tailor the CV for one job. It uses Calibri, real text, standard headings and clickable links, and fits on one A4 page. `npm run cv` overwrites it, so make permanent changes in `src/data`; save one-off edits under a different file name.

**Where to edit each CV section** (these files are the "CV form"):

| CV section | Edit in |
| --- | --- |
| Name, headline, contact line, photo | `src/data/personalInfo.ts` (`name`, `roles`, `email`, `social`, `cv.includePhoto`, `cv.portfolioUrl`) |
| Profile | `cv.summary` in `src/data/personalInfo.ts` |
| Education | `src/data/education.ts` + university / major / year in `personalInfo.ts` |
| Projects | `src/data/projects.ts` |
| Technical Skills | `src/data/skills.ts` (the `learning: true` card prints as "Currently learning") |
| **Certifications** | `src/data/certifications.ts`: one `{ title, issuer, image, credentialUrl }` block per certification (`credentialId` optional). On the CV, `credentialUrl` becomes a clickable "View credential" link. |
| **Languages** | `languages` in `src/data/personalInfo.ts`: `{ name: 'Thai', level: 'Conversational' }` (add, remove or reorder) |
| Strengths | `src/data/strengths.ts` |

Then rebuild the PDF (and the social-preview image `public/og-image.jpg`):

```bash
npm i -D playwright && npx playwright install chromium   # one-time
npm run cv            # writes the PDF and the .docx (add  -- --cv-only  to skip the preview image)
```

**Layout.** One column, standard section headings, real selectable text, links printed as readable URLs, and a static font (Inter) embedded as normal TrueType. All of that keeps it ATS-friendly. If the content no longer fits on one page, the script automatically uses a slightly denser layout. Only if that still doesn't fit does it continue on a second page, and it never splits an entry across pages. The output reports how many pages it produced.

Once the site is deployed, set `cv.portfolioUrl` to print your portfolio address. To use a CV you made yourself instead, put it in `public/cv/` and update `cv.url` / `cv.fileName`.

### Translations

- Interface text lives in `src/i18n/locales/{en,my,th,ja}.ts`. TypeScript reports an error if a translation is missing a key.
- Personal content in `src/data/*` accepts either a plain string or `{ en, my, th, ja }`. Missing languages fall back to English.
- The Thai and Burmese texts avoid gendered pronouns and particles (ครับ/ค่ะ, ကျွန်တော်/ကျွန်မ). **Ask a native speaker to review the translations**, especially the Burmese, before relying on them.

---

## Contact form

The site is static (no server of its own). The form sends messages straight from the browser to an email service. It never fakes a submission: "Message sent" appears only when the service explicitly confirms delivery (`{"success": "true"}`). Anything else shows "Message not sent", keeps the visitor's text, and offers the same message pre-filled in their email app. That includes an error, a timeout, an HTML page or an empty reply.

**Default: FormSubmit (free, no account, no API key)**

Messages are posted to `https://formsubmit.co/ajax/myatthuhein2883@gmail.com` (the email in `personalInfo.ts`) and arrive as a table, with *Reply* going to the sender.

> **Required one-time activation.** FormSubmit delivers nothing until the owner of that inbox clicks the **Activate Form** link it emails on the first submission. Until then it answers every message with `{"success":"false","message":"This form needs Activation…"}`, and the form shows: *"The online form has not been activated by the site owner yet…"*.
>
> 1. Open **myatthuhein2883@gmail.com** and find the email from FormSubmit ("Activate Form"; check **Spam** and **Promotions** too).
> 2. Click **Activate Form**.
> 3. Send a test message from your **live** site. If FormSubmit sends another activation email for that address, activate that one too.
> 4. You should see "Message sent" and receive the email.

The browser console shows the service's exact reply whenever a message is not accepted (`[contact form] formsubmit did not accept the message …`). That is the quickest way to diagnose problems.

Optional: after activation FormSubmit also gives you a random alias. Set `VITE_FORMSUBMIT_ID=<alias>` so your address isn't in the page source.

**Alternatives** (the first one that is set wins):

- **Web3Forms:** get an access key at https://web3forms.com (it is emailed to you instantly, no activation link) and set `VITE_WEB3FORMS_ACCESS_KEY=your-access-key`.
- **Formspree / Getform / your own API:** set `VITE_CONTACT_ENDPOINT=https://formspree.io/f/xxxxxxx`. Any endpoint that accepts a JSON `POST` and returns 2xx works.

Set these in `.env.local` and in your host's environment variables, then redeploy, because variables are baked in at build time. `VITE_` variables are visible in the browser, which is fine for these public form keys. Never put a secret API key in a `VITE_` variable.

---

## Deployment

### Vercel (recommended)

1. Push this folder to a GitHub repository.
2. On https://vercel.com, choose **Add New → Project** and import the repository. The framework is detected as **Vite**, and `vercel.json` already sets the build command, output directory, client-side routing rewrites and caching headers.
3. Under **Settings → Environment Variables**, add:
   - `VITE_SITE_URL`: your final URL, e.g. `https://myat-thu-hein.vercel.app`
   - optional: `VITE_FORMSUBMIT_ID`, `VITE_WEB3FORMS_ACCESS_KEY` or `VITE_CONTACT_ENDPOINT` (see [Contact form](#contact-form))
4. Deploy, then **Redeploy** whenever you change environment variables.

Or use the CLI: `npm i -g vercel && vercel --prod`.

### Netlify

1. On https://app.netlify.com, choose **Add new site → Import an existing project**. `netlify.toml` already sets the build command (`npm run build`), the publish directory (`dist`) and SPA redirects.
2. Add the same environment variables under **Site configuration → Environment variables**.

### After deploying

- [ ] Update `VITE_SITE_URL` to the real domain (canonical URL, Open Graph image, sitemap).
- [ ] Activate the contact form: click **Activate Form** in FormSubmit's email to myatthuhein2883@gmail.com (check Spam), then send a test message from the live site and confirm it arrives.
- [ ] Open every project's GitHub and Live Demo button.
- [ ] Check the social preview at https://www.opengraph.xyz.
- [ ] Replace the placeholders, or set `showPlaceholders: false`.
- [ ] Add your certifications to `src/data/certifications.ts`, set `cv.portfolioUrl`, and run `npm run cv` again.

---

## Project structure

```
src/
  components/
    Navbar/  Hero/  About/  Skills/  Projects/  Education/  Certifications/  Contact/  Footer/
    CommandPalette/     Palette dialog, provider (Ctrl/⌘+K), commands
    ui/                 Reusable primitives (Button, Section, Reveal, MotionToggle, CursorGlow, BackToTop, icons…)
  providers/            ThemeProvider, MotionPreferenceProvider
  pages/
    Home/               Single-page portfolio
    ProjectDetails/     /projects/:slug case-study page (only for projects with a caseStudy)
    NotFound/           404
  data/                 ← all editable content
  i18n/                 Language provider + locales (en, my, th, ja)
  hooks/                useProfile, useSocialLinks, useScrollSpy, useTheme, useMotionPreference,
                        useCommandPalette, useTilt, useParallax, useScrollProgress, useInViewport, …
  utils/                content visibility, validation, contact service, scrolling, i18n formatting
  styles/globals.css    Design tokens (colours for both themes), utilities, animations
public/                 favicon, og-image.jpg, cv/, images/profile/ (optimised photo), images/projects/ (project screenshots)
scripts/                Image optimisation, icon generation, CV + OG image generation (render-assets.mjs)
```

### How it fits together

- **Sections**: `utils/content.ts` works out which sections have content (`visibleSections`). The home page, navbar, mobile menu and footer all render from that one list, so a hidden section disappears everywhere at once and section numbers stay sequential.
- **Reusable UI** (`components/ui/`): `Section` + `SectionHeading` (numbered headings), `Reveal` (scroll-in fade, pure CSS), `Tag` (chips), `Button`/`buttonStyles`, `ExternalLink` (adds "opens in a new tab" for screen readers), `PulseDot`, `PlaceholderBadge`, `TechIcon`/`BrandIcons`.
- **Animation**: the hero entrance and scroll reveals use plain CSS, so nothing waits for JavaScript. Motion handles only the interactive pieces (menu indicator, mobile menu, palette, form messages) and loads in the background.

### Design system

- **Colours**: `#0B1120` / `#111827` backgrounds, `#3B82F6` primary and `#06B6D4` secondary accents, `#263244` borders. These are defined as CSS variables in `globals.css`, with matching light-theme values. Primary buttons use a slightly deeper blue (`#2563EB`) so white text meets WCAG AA contrast.
- **Category identities**: Full-Stack is blue, UI/UX violet, Cloud cyan, IT Support emerald and Academic amber. They are used consistently in skills and projects.
- **Type**: Geist and Geist Mono (self-hosted), with Noto Sans Myanmar, Thai and JP for the other languages. Burmese and Thai font files download only when that text appears; the Japanese font stylesheet loads only when Japanese is chosen.
