import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import QRCode from 'qrcode';

export interface TicketPdfInput {
  ticketNumber: string;
  registrationCode: string;
  participantName: string;
  eventTitle: string;
  eventVenue: string;
  eventDateTime: string;
  teamName?: string | null;
  qrToken: string;
}

export async function generateTicketPdfBytes(input: TicketPdfInput): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595, 420]); // A5 landscape-style pass

  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);

  const primary = rgb(0.09, 0.09, 0.11); // #18181b
  const accent = rgb(0.91, 0.35, 0.15); // #e85926
  const muted = rgb(0.45, 0.45, 0.5);
  const lightBg = rgb(0.97, 0.97, 0.98);

  // Header band
  page.drawRectangle({ x: 0, y: 345, width: 595, height: 75, color: primary });
  page.drawText('IGNITIA 2026 — OFFICIAL EVENT PASS', {
    x: 32,
    y: 388,
    size: 18,
    font: fontBold,
    color: rgb(1, 1, 1),
  });
  page.drawText(`TICKET #${input.ticketNumber}`, {
    x: 32,
    y: 365,
    size: 11,
    font: fontRegular,
    color: accent,
  });

  // Left details card
  page.drawRectangle({ x: 32, y: 40, width: 340, height: 280, color: lightBg });

  let y = 292;
  const drawField = (label: string, value: string) => {
    page.drawText(label.toUpperCase(), {
      x: 48,
      y,
      size: 8,
      font: fontBold,
      color: muted,
    });
    y -= 16;
    page.drawText(value.slice(0, 44), {
      x: 48,
      y,
      size: 12,
      font: fontBold,
      color: primary,
    });
    y -= 26;
  };

  drawField('Participant', input.participantName);
  drawField('Event', input.eventTitle);
  drawField('Venue & Schedule', `${input.eventVenue} • ${input.eventDateTime}`);
  drawField('Registration ID', input.registrationCode);
  if (input.teamName) {
    drawField('Team', input.teamName);
  }

  // Footer instructions
  page.drawText('Present this QR code at the venue entrance. Valid for single entry only.', {
    x: 48,
    y: 54,
    size: 8.5,
    font: fontRegular,
    color: muted,
  });

  // Pure-JS QR code matrix drawn directly with pdf-lib rectangles (100% Workers-compatible)
  const qr = QRCode.create(input.qrToken, { errorCorrectionLevel: 'M' });
  const moduleCount = qr.modules.size;
  const qrBoxSize = 170;
  const cellSize = qrBoxSize / moduleCount;
  const qrStartX = 398;
  const qrStartY = 120;

  page.drawRectangle({
    x: qrStartX - 8,
    y: qrStartY - 8,
    width: qrBoxSize + 16,
    height: qrBoxSize + 16,
    color: rgb(1, 1, 1),
    borderColor: rgb(0.85, 0.85, 0.88),
    borderWidth: 1,
  });

  for (let row = 0; row < moduleCount; row++) {
    for (let col = 0; col < moduleCount; col++) {
      if (qr.modules.get(row, col)) {
        page.drawRectangle({
          x: qrStartX + col * cellSize,
          y: qrStartY + (moduleCount - 1 - row) * cellSize,
          width: cellSize + 0.15,
          height: cellSize + 0.15,
          color: primary,
        });
      }
    }
  }

  page.drawText('SCAN AT ENTRY', {
    x: qrStartX + 42,
    y: qrStartY - 26,
    size: 9,
    font: fontBold,
    color: muted,
  });

  return pdfDoc.save();
}
