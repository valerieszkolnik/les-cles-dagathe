import { jsPDF } from 'jspdf'
import { BRAND_NAME } from '../constants'

const MIDNIGHT = [15, 30, 46]
const GOLD = [200, 138, 85]
const OLIVE = [90, 110, 88]
const INK = [40, 45, 50]
const MUTED = [110, 115, 120]

const PAGE_WIDTH = 210
const PAGE_HEIGHT = 297
const MARGIN = 18
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2

const todayFormatter = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

function createCursor(doc) {
  let y = 0

  const ensureSpace = (needed) => {
    if (y + needed > PAGE_HEIGHT - MARGIN) {
      doc.addPage()
      y = MARGIN
    }
  }

  return {
    get y() {
      return y
    },
    set y(value) {
      y = value
    },
    ensureSpace,
    advance(amount) {
      y += amount
    },
  }
}

function drawHeader(doc) {
  doc.setFillColor(...MIDNIGHT)
  doc.rect(0, 0, PAGE_WIDTH, 34, 'F')

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(16)
  doc.setTextColor(...GOLD)
  doc.text("LES CLÉS D'AGATHÉ", PAGE_WIDTH / 2, 16, { align: 'center' })

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)
  doc.setTextColor(255, 255, 255)
  doc.text('MANDAT DE PRESTATION DE CONCIERGERIE', PAGE_WIDTH / 2, 24, {
    align: 'center',
  })

  doc.setFontSize(8)
  doc.setTextColor(200, 200, 205)
  doc.text("Conciergerie privée — Cap d'Agde", PAGE_WIDTH / 2, 30, {
    align: 'center',
  })
}

function drawSectionTitle(doc, cursor, title) {
  cursor.ensureSpace(14)
  cursor.advance(10)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(11.5)
  doc.setTextColor(...MIDNIGHT)
  doc.text(title, MARGIN, cursor.y)
  doc.setDrawColor(...GOLD)
  doc.setLineWidth(0.6)
  doc.line(MARGIN, cursor.y + 2, MARGIN + 28, cursor.y + 2)
  cursor.advance(7)
}

function drawParagraph(doc, cursor, text, { fontSize = 9.5, lineHeight = 5 } = {}) {
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(fontSize)
  doc.setTextColor(...INK)
  const lines = doc.splitTextToSize(text, CONTENT_WIDTH)
  lines.forEach((line) => {
    cursor.ensureSpace(lineHeight)
    doc.text(line, MARGIN, cursor.y)
    cursor.advance(lineHeight)
  })
}

function drawInfoCard(doc, cursor, title, rows) {
  const rowHeight = 5.5
  const cardHeight = rowHeight * rows.length + 10
  cursor.ensureSpace(cardHeight + 4)

  doc.setDrawColor(...GOLD)
  doc.setLineWidth(0.4)
  doc.roundedRect(MARGIN, cursor.y, CONTENT_WIDTH, cardHeight, 2, 2)

  cursor.advance(7)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9)
  doc.setTextColor(...OLIVE)
  doc.text(title.toUpperCase(), MARGIN + 5, cursor.y)
  cursor.advance(6)

  rows.forEach(([label, value]) => {
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(9)
    doc.setTextColor(...MUTED)
    doc.text(label, MARGIN + 5, cursor.y)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(...INK)
    doc.text(String(value || '—'), MARGIN + 50, cursor.y)
    cursor.advance(rowHeight)
  })

  cursor.advance(5)
}

export function generateMandatePdf(data) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const cursor = createCursor(doc)

  drawHeader(doc)
  cursor.y = 46

  drawParagraph(
    doc,
    cursor,
    `Entre les soussignés, le présent mandat de prestation de conciergerie est conclu entre :`,
  )
  cursor.advance(2)

  drawInfoCard(doc, cursor, 'Le Mandant (Propriétaire)', [
    ['Nom complet', data.ownerName],
    ['Adresse fiscale', data.ownerAddress],
    ['Email', data.ownerEmail],
    ['Téléphone', data.ownerPhone],
  ])

  drawInfoCard(doc, cursor, 'Le Mandataire', [
    ['Société', BRAND_NAME],
    ['Activité', 'Conciergerie privée & gestion locative'],
    ['Zone', "Cap d'Agde et littoral agathois"],
  ])

  drawSectionTitle(doc, cursor, 'Description du bien confié')
  drawInfoCard(doc, cursor, 'Bien confié', [
    ['Villa', data.villaName],
    ['Quartier', data.neighborhood],
    ['Adresse', data.villaAddress],
    ['Capacité (couchages)', `${data.capacity} personnes`],
    ['Collection souscrite', data.collection],
  ])

  drawSectionTitle(doc, cursor, 'Article 1 — Étendue des prestations')
  drawParagraph(
    doc,
    cursor,
    "Le Mandataire assure la gestion intégrale du bien confié : diffusion multi-plateformes, sélection rigoureuse des voyageurs, accueil et suivi du séjour, ménage professionnel entre chaque location et intendance technique courante. Un rapport photo horodaté est systématiquement établi après chaque ménage et transmis au Mandant via son Espace Propriétaire en ligne, garantissant une traçabilité complète de l'état du bien.",
  )

  drawSectionTitle(doc, cursor, 'Article 2 — Encaissement direct propriétaire')
  drawParagraph(
    doc,
    cursor,
    "Les loyers perçus au titre des séjours voyageurs sont versés directement sur le compte bancaire du Mandant, via Stripe Connect et les virements directs des plateformes de réservation. Le Mandataire n'effectue à aucun moment de maniement de fonds pour le compte du Mandant et ne dispose d'aucun accès aux sommes encaissées, conformément à la réglementation applicable aux activités de conciergerie.",
  )

  drawSectionTitle(doc, cursor, 'Article 3 — Honoraires & Intendance')
  drawParagraph(
    doc,
    cursor,
    `En contrepartie de ses prestations, le Mandataire perçoit des honoraires de conciergerie s'élevant à ${data.feeRate} % HT, calculés sur le montant des loyers hors frais de ménage. Les frais de ménage voyageur, d'un montant de ${data.cleaningFee} € par rotation, sont réglés directement par les voyageurs et ne sont pas inclus dans l'assiette des honoraires. L'intendance hors saison (surveillance technique, piscine et jardin en dehors des périodes de location) est assurée selon les modalités suivantes : ${data.offSeasonOption}.`,
  )

  drawSectionTitle(doc, cursor, 'Article 4 — Caution, discrétion & confidentialité')
  drawParagraph(
    doc,
    cursor,
    "Une caution digitale sécurisée est systématiquement collectée auprès du voyageur avant chaque arrivée, selon les modalités en vigueur sur la plateforme de réservation concernée. Le Mandataire s'engage à une discrétion absolue concernant l'identité du Mandant, l'adresse précise du bien et toute information à caractère personnel ou patrimonial portée à sa connaissance dans le cadre du présent mandat.",
  )

  drawSectionTitle(doc, cursor, 'Article 5 — Durée & disponibilité propriétaire')
  drawParagraph(
    doc,
    cursor,
    "Le présent mandat est conclu pour une durée indéterminée. Il peut être résilié par chacune des parties moyennant un préavis raisonnable notifié par écrit, sans pénalité. Le Mandant conserve à tout moment la faculté de bloquer des périodes personnelles d'occupation du bien depuis son Espace Propriétaire en ligne, sous la seule réserve qu'aucune réservation voyageur ne soit déjà confirmée sur la période souhaitée.",
  )

  cursor.ensureSpace(55)
  cursor.advance(8)
  doc.setFont('helvetica', 'italic')
  doc.setFontSize(9.5)
  doc.setTextColor(...INK)
  doc.text(`Fait au Cap d'Agde, le ${todayFormatter.format(new Date())}`, MARGIN, cursor.y)
  cursor.advance(14)

  const boxWidth = (CONTENT_WIDTH - 10) / 2
  const boxHeight = 28

  doc.setDrawColor(...MIDNIGHT)
  doc.setLineWidth(0.4)
  doc.roundedRect(MARGIN, cursor.y, boxWidth, boxHeight, 2, 2)
  doc.roundedRect(MARGIN + boxWidth + 10, cursor.y, boxWidth, boxHeight, 2, 2)

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9)
  doc.setTextColor(...OLIVE)
  doc.text('LE MANDANT', MARGIN + 5, cursor.y + 7)
  doc.text('LE MANDATAIRE', MARGIN + boxWidth + 15, cursor.y + 7)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  doc.setTextColor(...MUTED)
  doc.text('(signature précédée de « Lu et approuvé »)', MARGIN + 5, cursor.y + 13)
  doc.text(
    '(signature précédée de « Lu et approuvé »)',
    MARGIN + boxWidth + 15,
    cursor.y + 13,
  )

  const fileSlug = (data.villaName || 'villa')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

  doc.save(`mandat-conciergerie-${fileSlug || 'villa'}.pdf`)
}
