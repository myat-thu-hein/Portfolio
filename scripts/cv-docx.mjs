/**
 * Word (.docx) version of the CV, built from the same content model as the PDF
 * (see scripts/render-assets.mjs). Called by `npm run cv`.
 *
 * ATS-friendly: real text in normal paragraphs (no text boxes, no layout tables), standard
 * heading styles, clickable links that also show the URL, and Calibri, which every copy of
 * Microsoft Word has (LibreOffice substitutes the metric-identical Carlito).
 */
import { readFile } from 'node:fs/promises'
import {
  BorderStyle,
  Document,
  ExternalHyperlink,
  HeadingLevel,
  HorizontalPositionAlign,
  HorizontalPositionRelativeFrom,
  ImageRun,
  Packer,
  Paragraph,
  TabStopType,
  TextRun,
  TextWrappingSide,
  TextWrappingType,
  VerticalPositionAlign,
  VerticalPositionRelativeFrom,
} from 'docx'

const FONT = 'Calibri'
const INK = '111827'
const TEXT = '1F2937'
const MUTED = '4B5563'
const ACCENT = '1E3A8A'
const RULE = 'CBD5E1'

// A4 with 0.75" margins (all sizes in twentieths of a point).
const PAGE = { width: 11906, height: 16838 }
const MARGIN = 1080
const TEXT_WIDTH = PAGE.width - 2 * MARGIN
const LABEL_WIDTH = 2100 // skills label column

const run = (text, options = {}) => new TextRun({ text, font: FONT, ...options })

/** A link that shows its readable URL and stays clickable. */
const link = (text, url, options = {}) =>
  new ExternalHyperlink({ link: url, children: [run(text, { color: ACCENT, ...options })] })

const separator = (size) => run('  |  ', { color: '9CA3AF', size })

function sectionHeading(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_1, children: [run(text.toUpperCase())] })
}

function contactLine(items) {
  const children = []
  items.forEach((item, i) => {
    if (i > 0) children.push(separator(19))
    children.push(item.url ? link(item.text, item.url, { size: 19 }) : run(item.text, { size: 19, color: MUTED }))
  })
  return new Paragraph({ spacing: { before: 60, after: 0 }, children })
}

/** Left text and right text on one line (right tab at the margin). */
function splitLine(left, right, { leftOptions = {}, before = 0 } = {}) {
  return new Paragraph({
    spacing: { before, after: 0 },
    keepNext: true,
    tabStops: [{ type: TabStopType.RIGHT, position: TEXT_WIDTH }],
    children: [run(left, leftOptions), run(`\t${right}`, { size: 19, color: MUTED })],
  })
}

export async function buildCvDocx(model) {
  const children = []

  /* Header: name, headline, contact line; photo floats at the top right. */
  const nameChildren = [run(model.name, { bold: true, size: 48, color: INK })]
  if (model.photoFile) {
    nameChildren.push(
      new ImageRun({
        type: 'jpg',
        data: await readFile(model.photoFile),
        transformation: { width: 62, height: 78 },
        altText: { name: 'Photo', title: model.name, description: `Photo of ${model.name}` },
        floating: {
          horizontalPosition: { relative: HorizontalPositionRelativeFrom.MARGIN, align: HorizontalPositionAlign.RIGHT },
          verticalPosition: { relative: VerticalPositionRelativeFrom.MARGIN, align: VerticalPositionAlign.TOP },
          wrap: { type: TextWrappingType.SQUARE, side: TextWrappingSide.LEFT },
          margins: { left: 114300 },
        },
      }),
    )
  }
  children.push(new Paragraph({ spacing: { after: 0 }, children: nameChildren }))
  children.push(new Paragraph({ spacing: { before: 40, after: 0 }, children: [run(model.headline, { bold: true, size: 22, color: ACCENT })] }))
  children.push(contactLine(model.contact))
  // Rule under the header; the spacing keeps it below the photo.
  children.push(
    new Paragraph({
      spacing: { before: model.photoFile ? 200 : 120, after: 0 },
      border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: INK, space: 1 } },
      children: [run('', { size: 4 })],
    }),
  )

  /* Profile */
  children.push(sectionHeading('Profile'), new Paragraph({ children: [run(model.summary)] }))

  /* Education */
  const edu = model.education
  children.push(
    sectionHeading('Education'),
    splitLine(edu.institution, edu.graduation, { leftOptions: { bold: true, color: INK } }),
    splitLine(edu.programme, edu.location),
  )

  /* Projects */
  if (model.projects.length) {
    children.push(sectionHeading('Projects'))
    model.projects.forEach((project, i) => {
      // Title, then the repository and live-demo URLs on the same line.
      const titleLine = [run(project.title, { bold: true, color: INK })]
      project.links.forEach((l) => titleLine.push(separator(19), link(l.text, l.url, { size: 19 })))
      children.push(
        new Paragraph({ spacing: { before: i === 0 ? 0 : 100, after: 0 }, keepNext: true, children: titleLine }),
        new Paragraph({ keepNext: true, keepLines: true, children: [run(project.summary)] }),
        new Paragraph({ keepLines: true, children: [run('Technologies: ', { bold: true, size: 19, color: INK }), run(project.technologies, { size: 19, color: MUTED })] }),
      )
    })
  }

  /* Technical skills: "Label:<tab>items" with a hanging indent, so wrapped lines align. */
  if (model.skills.length) {
    children.push(sectionHeading('Technical Skills'))
    for (const row of model.skills) {
      children.push(
        new Paragraph({
          spacing: { after: 20 },
          keepLines: true,
          indent: { left: LABEL_WIDTH, hanging: LABEL_WIDTH },
          tabStops: [{ type: TabStopType.LEFT, position: LABEL_WIDTH }],
          children: [run(`${row.label}:`, { bold: true, color: INK }), run(`\t${row.text}`)],
        }),
      )
    }
  }

  /* Certifications */
  if (model.certifications.length) {
    children.push(sectionHeading('Certifications'))
    for (const cert of model.certifications) {
      const parts = [run(cert.title, { bold: true, color: INK }), run(` — ${cert.issuer}`)]
      if (cert.credentialId) parts.push(run(` · Credential ID: ${cert.credentialId}`, { size: 19, color: MUTED }))
      if (cert.credentialUrl) parts.push(run(' · ', { size: 19, color: MUTED }), link(cert.credentialUrl.replace(/^https?:\/\/(www\.)?/, ''), cert.credentialUrl, { size: 19 }))
      children.push(new Paragraph({ spacing: { after: 20 }, children: parts }))
    }
  }

  /* Languages */
  if (model.languages.length) {
    const parts = []
    model.languages.forEach((language, i) => {
      if (i > 0) parts.push(separator(21))
      parts.push(run(language.name, { bold: true, color: INK }), run(` — ${language.level}`))
    })
    children.push(sectionHeading('Languages'), new Paragraph({ children: parts }))
  }

  /* Strengths */
  if (model.strengths) children.push(sectionHeading('Strengths'), new Paragraph({ children: [run(model.strengths)] }))

  const doc = new Document({
    creator: model.name,
    title: `${model.name} — CV`,
    description: `Curriculum vitae of ${model.name}`,
    styles: {
      default: {
        document: { run: { font: FONT, size: 21, color: TEXT }, paragraph: { spacing: { after: 0, line: 240 } } },
        heading1: {
          run: { font: FONT, size: 22, bold: true, color: ACCENT },
          paragraph: {
            spacing: { before: 160, after: 60 },
            keepNext: true,
            border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: RULE, space: 2 } },
          },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            size: PAGE,
            margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN },
          },
        },
        children,
      },
    ],
  })

  return Packer.toBuffer(doc)
}

