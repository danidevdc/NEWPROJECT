import jsPDF from 'jspdf'
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, BorderStyle } from 'docx'
import { saveAs } from 'file-saver'

// Generar PDF
export const generatePDF = async (cv, colorMode = 'color') => {
  const doc = new jsPDF()
  const isColor = colorMode === 'color'

  // Colores
  const primaryColor = isColor ? [79, 70, 229] : [0, 0, 0]
  const secondaryColor = isColor ? [100, 116, 139] : [64, 64, 64]
  const accentColor = isColor ? [16, 185, 129] : [0, 0, 0]

  let yPos = 20
  const margin = 20
  const pageWidth = doc.internal.pageSize.getWidth()
  const maxWidth = pageWidth - (margin * 2)

  // Función auxiliar para agregar texto con wrap
  const addText = (text, x, y, options = {}) => {
    const fontSize = options.fontSize || 10
    const maxWidth = options.maxWidth || maxWidth
    doc.setFontSize(fontSize)
    const lines = doc.splitTextToSize(text, maxWidth)
    doc.text(lines, x, y)
    return lines.length * (fontSize * 0.5)
  }

  // Encabezado - Nombre
  doc.setFontSize(24)
  doc.setTextColor(...primaryColor)
  doc.setFont(undefined, 'bold')
  doc.text(cv.nombre, margin, yPos)
  yPos += 10

  // Información de contacto
  doc.setFontSize(10)
  doc.setTextColor(...secondaryColor)
  doc.setFont(undefined, 'normal')
  doc.text(`${cv.email} | ${cv.telefono}${cv.direccion ? ' | ' + cv.direccion : ''}`, margin, yPos)
  yPos += 8

  // Línea separadora
  doc.setDrawColor(...accentColor)
  doc.setLineWidth(0.5)
  doc.line(margin, yPos, pageWidth - margin, yPos)
  yPos += 10

  // Resumen Profesional
  doc.setFontSize(14)
  doc.setTextColor(...primaryColor)
  doc.setFont(undefined, 'bold')
  doc.text('RESUMEN PROFESIONAL', margin, yPos)
  yPos += 7

  doc.setFontSize(10)
  doc.setTextColor(0, 0, 0)
  doc.setFont(undefined, 'normal')
  const resumenHeight = addText(cv.resumen, margin, yPos, { maxWidth })
  yPos += resumenHeight + 10

  // Experiencia Laboral
  if (yPos > 250) {
    doc.addPage()
    yPos = 20
  }

  doc.setFontSize(14)
  doc.setTextColor(...primaryColor)
  doc.setFont(undefined, 'bold')
  doc.text('EXPERIENCIA LABORAL', margin, yPos)
  yPos += 7

  doc.setFontSize(10)
  doc.setTextColor(0, 0, 0)
  doc.setFont(undefined, 'normal')
  const experienciaHeight = addText(cv.experiencia, margin, yPos, { maxWidth })
  yPos += experienciaHeight + 10

  // Educación
  if (yPos > 250) {
    doc.addPage()
    yPos = 20
  }

  doc.setFontSize(14)
  doc.setTextColor(...primaryColor)
  doc.setFont(undefined, 'bold')
  doc.text('EDUCACIÓN', margin, yPos)
  yPos += 7

  doc.setFontSize(10)
  doc.setTextColor(0, 0, 0)
  doc.setFont(undefined, 'normal')
  const educacionHeight = addText(cv.educacion, margin, yPos, { maxWidth })
  yPos += educacionHeight + 10

  // Habilidades
  if (yPos > 250) {
    doc.addPage()
    yPos = 20
  }

  doc.setFontSize(14)
  doc.setTextColor(...primaryColor)
  doc.setFont(undefined, 'bold')
  doc.text('HABILIDADES', margin, yPos)
  yPos += 7

  doc.setFontSize(10)
  doc.setTextColor(0, 0, 0)
  doc.setFont(undefined, 'normal')
  const habilidadesHeight = addText(cv.habilidades, margin, yPos, { maxWidth })
  yPos += habilidadesHeight + 10

  // Idiomas (si existe)
  if (cv.idiomas && cv.idiomas.trim()) {
    if (yPos > 250) {
      doc.addPage()
      yPos = 20
    }

    doc.setFontSize(14)
    doc.setTextColor(...primaryColor)
    doc.setFont(undefined, 'bold')
    doc.text('IDIOMAS', margin, yPos)
    yPos += 7

    doc.setFontSize(10)
    doc.setTextColor(0, 0, 0)
    doc.setFont(undefined, 'normal')
    addText(cv.idiomas, margin, yPos, { maxWidth })
  }

  // Guardar PDF
  const fileName = `CV_${cv.nombre.replace(/\s+/g, '_')}_${colorMode}.pdf`
  doc.save(fileName)
}

// Generar documento Word
export const generateWordDoc = async (cv, colorMode = 'color') => {
  const isColor = colorMode === 'color'

  // Colores en formato hexadecimal
  const primaryColor = isColor ? '4F46E5' : '000000'
  const secondaryColor = isColor ? '64748B' : '404040'

  const sections = []

  // Función auxiliar para crear párrafos de texto
  const createTextParagraph = (text) => {
    return text.split('\n').map(line =>
      new Paragraph({
        children: [new TextRun({ text: line, size: 22 })],
        spacing: { after: 100 }
      })
    )
  }

  // Encabezado - Nombre
  sections.push(
    new Paragraph({
      text: cv.nombre,
      heading: HeadingLevel.HEADING_1,
      alignment: AlignmentType.LEFT,
      spacing: { after: 200 },
      color: primaryColor,
    })
  )

  // Información de contacto
  sections.push(
    new Paragraph({
      children: [
        new TextRun({
          text: `${cv.email} | ${cv.telefono}${cv.direccion ? ' | ' + cv.direccion : ''}`,
          size: 20,
          color: secondaryColor
        })
      ],
      spacing: { after: 400 }
    })
  )

  // Resumen Profesional
  sections.push(
    new Paragraph({
      text: 'RESUMEN PROFESIONAL',
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 200, after: 200 },
      color: primaryColor,
      border: {
        bottom: {
          color: primaryColor,
          space: 1,
          style: BorderStyle.SINGLE,
          size: 6,
        },
      },
    })
  )

  sections.push(...createTextParagraph(cv.resumen))

  // Experiencia Laboral
  sections.push(
    new Paragraph({
      text: 'EXPERIENCIA LABORAL',
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 400, after: 200 },
      color: primaryColor,
      border: {
        bottom: {
          color: primaryColor,
          space: 1,
          style: BorderStyle.SINGLE,
          size: 6,
        },
      },
    })
  )

  sections.push(...createTextParagraph(cv.experiencia))

  // Educación
  sections.push(
    new Paragraph({
      text: 'EDUCACIÓN',
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 400, after: 200 },
      color: primaryColor,
      border: {
        bottom: {
          color: primaryColor,
          space: 1,
          style: BorderStyle.SINGLE,
          size: 6,
        },
      },
    })
  )

  sections.push(...createTextParagraph(cv.educacion))

  // Habilidades
  sections.push(
    new Paragraph({
      text: 'HABILIDADES',
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 400, after: 200 },
      color: primaryColor,
      border: {
        bottom: {
          color: primaryColor,
          space: 1,
          style: BorderStyle.SINGLE,
          size: 6,
        },
      },
    })
  )

  sections.push(...createTextParagraph(cv.habilidades))

  // Idiomas
  if (cv.idiomas && cv.idiomas.trim()) {
    sections.push(
      new Paragraph({
        text: 'IDIOMAS',
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 400, after: 200 },
        color: primaryColor,
        border: {
          bottom: {
            color: primaryColor,
            space: 1,
            style: BorderStyle.SINGLE,
            size: 6,
          },
        },
      })
    )

    sections.push(...createTextParagraph(cv.idiomas))
  }

  // Crear documento
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: sections,
      },
    ],
  })

  // Generar y guardar
  const blob = await Packer.toBlob(doc)
  const fileName = `CV_${cv.nombre.replace(/\s+/g, '_')}_${colorMode}.docx`
  saveAs(blob, fileName)
}
