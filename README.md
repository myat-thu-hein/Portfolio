# Myat Thu Hein — Personal Portfolio

A responsive 3D portfolio for a Full-Stack Developer internship, built with **React 19, TypeScript, Tailwind CSS v4, Vite, three.js / React Three Fiber, Motion and Lucide**. All of the professional content comes from the CV in `public/cv/Myat-Thu-Hein-Resume-FullStack.pdf`.

- Six sections: Hero, About, Skills, Projects, Certifications and Contact.
- Focus: **Full-Stack Software Development and UI/UX Design**.
- Four real projects from the CV (SmartPOS, ShopShare, AI Interview Coach, DocChat), each with a Live Demo and a GitHub button, and three certifications (IBM Full Stack Software Developer, Google UX Design, Linux System Administration).
- **3D**: glass technology tokens orbit the portrait in the hero, and the Skills section has an interactive sphere of technologies you can spin. Both load lazily and fall back to 2D. See [3D scenes](#3d-scenes).
- The CV (PDF) downloads in one click from the navbar, hero, mobile menu and command palette.
- Interactive touches: typing roles, 3D-tilt project and certificate cards, perspective scroll reveals and a <kbd>Ctrl</kbd>/<kbd>⌘</kbd>+<kbd>K</kbd> command palette. See [Interactive features](#interactive-features).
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
| `npm run og`        | Re-generate the social-preview image (`public/og-image.jpg`)         |

Requires Node.js 20.19+ (22 recommended).

---

## Interactive features

| Feature | Where | Notes |
| --- | --- | --- |
| **Typing roles** | Hero | Cycles `typedRoles` from `personalInfo.ts`. Screen readers hear the full list once. |
| **Animated intro** | Hero | The name rises letter by letter, headline lines slide in, and the middle line carries a slowly drifting gradient. |
| **3D hero** | Hero | Glass tokens (React, Next.js, TypeScript, NestJS, Figma, PostgreSQL, Tailwind CSS) orbit the portrait in front of a holographic wireframe and a field of particles. The scene leans towards the mouse and drifts with the scroll. See [3D scenes](#3d-scenes). |
| **Interests** | Hero | The two professional interests (Full-Stack Software Developer, UI/UX Designer) link to their Skills cards. The background grid lights up around the mouse. |
| **Skill sphere** | Skills | Every technology with a brand icon, on a 3D sphere. Drag (mouse or touch) to spin it; it keeps turning slowly on its own, and the icon under the pointer grows. The cards beside it list the same skills as text. |
| **Project and certificate cards** | Projects, Certifications | Subtle 3D tilt (mouse only), cursor-following border glow and image zoom. Clicking a project screenshot opens the live demo. |
| **Scroll effects** | Everywhere | Sections and cards rise and tilt upright in perspective as they scroll into view, heading lines draw in, and gentle parallax. |
| **Command palette** | <kbd>Ctrl</kbd>+<kbd>K</kbd> / <kbd>⌘</kbd>+<kbd>K</kbd> | Keyboard shortcut only (no navbar button). Go to any section, download the CV, copy the email, open a project's live demo, switch theme / language / animations, open GitHub and LinkedIn. ARIA combobox. |
| **Theme switch** | Navbar, mobile menu, palette | Circular reveal from the button you pressed (View Transitions API), a colour fade elsewhere, and instant with reduced motion. |
| **Cursor glow, back-to-top** | Desktop / everywhere | The glow never replaces the cursor and is off on touch devices. The floating back-to-top button hides over the footer. |

**Accessibility & motion.** Everything works by keyboard. The site honours the OS "reduce motion" setting, and there is also an on-site **Pause animations** control (in the hero and the palette; WCAG 2.2.2), remembered between visits. Paused or reduced: typing becomes a static list, the 3D scenes show a still frame, looping effects stop and reveals become a plain fade. Entrance transitions still finish, so no content is ever hidden. The 3D scenes are decorative (`aria-hidden`); everything they show is also on the page as text.

**Performance.** The initial JavaScript is about 195 KB gzip (app + React/router); the animation features (32 KB) load in the background. three.js (about 245 KB gzip) is a separate chunk that is never on the critical path: the hero scene loads once the page is idle and the skill sphere only when the Skills section comes near the screen. Project screenshots are 15–55 KB WebP files that load lazily. The hero photo is preloaded and is the Largest Contentful Paint element. Pausing animations brings idle CPU to zero.

### 3D scenes

The 3D layer lives in `src/components/three/`:

| File | What it is |
| --- | --- |
| `Lazy3D.tsx` | `Hero3D` and `Skills3D`: the wrappers the page uses. They lazy-load the scenes, start and stop animation (visible on screen, tab visible, animations not paused or reduced), pick a lighter version for phones and catch any WebGL error so the page carries on without 3D. |
| `HeroCanvas.tsx` | The hero scene. It measures the portrait on every layout change, so the tokens always orbit the photo and stay out of the text column. |
| `SkillsCanvas.tsx` | The skill sphere. The camera distance adapts to the box, so the sphere always fits. |
| `textures.ts` | Draws the technology icons (from the same data as `TechIcon`) onto canvas textures: no image files or network requests. |

The scenes use plain three.js objects (no model files, no HDR downloads) and render only while they are on screen. On phones there are fewer objects, a lower pixel ratio and no glass refraction. Without WebGL, or with Data Saver on, the 3D is skipped: the hero shows floating 2D icons and the Skills cards sit side by side.

---

## Updating your content

All personal content lives in **`src/data/`**, so you never need to touch the components.

| File                         | What to edit                                                                     |
| ---------------------------- | -------------------------------------------------------------------------------- |
| `src/data/personalInfo.ts`   | Name, roles, university, degree, academic year, graduation year, location, internship availability, languages, email, phone, GitHub/LinkedIn, CV file, photo, headline, intro, bio |
| `src/data/skills.ts`         | Skill categories (Full-Stack Development, UI/UX Design) and their groups         |
| `src/data/projects.ts`       | Project cards: name, tagline, highlights, technologies, GitHub/demo links, thumbnail |
| `src/data/certifications.ts` | Certifications you hold                                                          |
| `src/data/strengths.ts`      | The "How I work" professional strengths                                          |
| `src/data/site.ts`           | `showPlaceholders` switch, footer copyright year, contact-form settings          |

**Each fact lives in one place.** For example, `academicYear: 3` in `personalInfo.ts` becomes "Third Year" / "ชั้นปีที่ 3" / "3年生" / "တတိယနှစ်" in the About card and the hero's university card. Change it to `4` and the whole site updates.

**Keep the site and the CV in step.** The content follows `public/cv/Myat-Thu-Hein-Resume-FullStack.pdf`. When the CV changes, update the matching data file (table above) and replace the PDF.

### Placeholders — replace before applying

The site doesn't invent projects, certifications or coursework. Wherever content is still missing there is a **clearly labelled placeholder** (amber "Placeholder" badge), so you can see the layout:

- none at the moment (projects and certifications are all real content)

If you ever add placeholders and want to share the site before replacing them, set `showPlaceholders: false` in `src/data/site.ts`. Placeholder entries are then hidden, and sections with nothing left in them (and their menu links) disappear.

### Skills

Each card in `src/data/skills.ts` is one professional focus: **Full-Stack Development** (Frontend, Backend, Databases, Tools & deployment, as in the CV) and **UI/UX Design** (design practice from the Google UX Design certificate, and Figma). There are no percentage bars. Every skill with a brand icon (see `src/components/ui/techIcons.ts`) also appears on the 3D sphere.

### Images (certificates, project screenshots)

Put image files in `public/images/…` and reference them **without** `public` in the path: the file `public/images/certifications/UXDesign.webp` is written as `image: '/images/certifications/UXDesign.webp'`. Vite publishes the `public` folder at the root of the site. File names are case-sensitive on Vercel (`UXDesign.webp` ≠ `uxdesign.webp`). The build checks every certification and project image and stops with a clear message if a file is missing, so a broken image can't be deployed. WebP files around 900px wide keep the page fast (the three certificates are 40–60 KB each).

### Projects

`src/data/projects.ts` holds the projects (currently four, in the same order as the CV). Each card shows the name, the tagline, the "What I built" highlights (the CV's bullet points), the technologies (the first 6, then "+N"), a **GitHub** button and a **Live Demo** button. A button only appears when its link is set.

- **Thumbnails** are 16:10 screenshots from each repository's `docs/screenshots/`, saved as `public/images/projects/<slug>-640.webp` and `-1280.webp`. To replace one, save new files with the same names (or change the paths in `projects.ts`). Without a thumbnail, a cover is generated.
- **Case studies (optional):** add a `caseStudy` object to a project (see `ProjectCaseStudy` in `src/types/index.ts`). That project then gets a **Case study** button and a page at `/projects/<slug>`, and is added to the sitemap.

### Replacing the photo

Overwrite `scripts/source-images/profile.jpg` (portrait, ideally 4:5, at least 1000 px wide) and run `npm run images`. This regenerates the AVIF, WebP and JPEG files in `public/images/profile/`. They live in `public/` with fixed names so `index.html` can preload the photo before the JavaScript loads, which makes the page appear faster.

### The CV

`public/cv/Myat-Thu-Hein-Resume-FullStack.pdf` is the CV that the navbar, hero, mobile menu and command palette download. To update it, replace the file and keep the name, or put a new file in `public/cv/` and change `cv.url` / `cv.fileName` in `src/data/personalInfo.ts`. Then update the website data to match (see [Updating your content](#updating-your-content)).

### Social-preview image

`public/og-image.jpg` (1200×630) is rendered from `scripts/templates/og-image.html`. After editing the template:

```bash
npm i -D playwright && npx playwright install chromium   # one-time
npm run og
```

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
- [ ] Click **Download CV** and check that the PDF opens.

---

## Project structure

```
src/
  components/
    Navbar/  Hero/  About/  Skills/  Projects/  Certifications/  Contact/  Footer/
    three/              3D scenes (React Three Fiber): hero tokens, skill sphere, lazy wrappers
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
                        useCommandPalette, useTilt, useParallax, useInViewport, useScenes3D, …
  utils/                content visibility, validation, contact service, scrolling, i18n formatting
  styles/globals.css    Design tokens (colours for both themes), utilities, animations
public/                 favicon, og-image.jpg, cv/, images/profile/ (optimised photo), images/projects/ (project screenshots)
scripts/                Image optimisation, icon generation, OG image generation (render-assets.mjs)
```

### How it fits together

- **Sections**: `utils/content.ts` works out which sections have content (`visibleSections`). The home page, navbar, mobile menu and footer all render from that one list, so a hidden section disappears everywhere at once and section numbers stay sequential.
- **Reusable UI** (`components/ui/`): `Section` + `SectionHeading` (numbered headings), `Reveal` (scroll-in fade, pure CSS), `Tag` (chips), `Button`/`buttonStyles`, `ExternalLink` (adds "opens in a new tab" for screen readers), `PulseDot`, `PlaceholderBadge`, `TechIcon`/`BrandIcons`.
- **Animation**: the hero entrance and scroll reveals use plain CSS, so nothing waits for JavaScript. Motion handles only the interactive pieces (menu indicator, mobile menu, palette, form messages) and loads in the background. The 3D scenes (three.js) load last.

### Design system

- **Colours**: `#0B1120` / `#111827` backgrounds, `#3B82F6` primary and `#06B6D4` secondary accents, `#263244` borders. These are defined as CSS variables in `globals.css`, with matching light-theme values. Primary buttons use a slightly deeper blue (`#2563EB`) so white text meets WCAG AA contrast.
- **Category identities**: Full-Stack is blue, UI/UX violet and Academic amber. They are used consistently in skills and projects.
- **Type**: Geist and Geist Mono (self-hosted), with Noto Sans Myanmar, Thai and JP for the other languages. Burmese and Thai font files download only when that text appears; the Japanese font stylesheet loads only when Japanese is chosen.
