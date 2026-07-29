import PDFDocument from 'pdfkit';
import crypto from 'crypto';
import QRCode from 'qrcode';

export interface CertificateData {
  serialNumber: string;
  studentName: string;
  internshipTitle: string;
  companyName: string;
  duration: string;
  issueDate: string;
}

export const generateCertificatePDFBuffer = async (data: CertificateData): Promise<{ buffer: Buffer; hash: string }> => {
  return new Promise(async (resolve, reject) => {
    try {
      const doc = new PDFDocument({ size: 'A4', layout: 'landscape', margin: 40 });
      const buffers: Buffer[] = [];

      doc.on('data', buffers.push.bind(buffers));
      doc.on('end', () => {
        const pdfBuffer = Buffer.concat(buffers);
        const hash = crypto.createHash('sha256').update(pdfBuffer).digest('hex');
        resolve({ buffer: pdfBuffer, hash: `0x${hash}` });
      });

      // Generate QR Code data URL
      const qrDataUrl = await QRCode.toDataURL(`https://internsphere.ai/verify-certificate/${data.serialNumber}`);

      // Styling Certificate
      doc.rect(20, 20, doc.page.width - 40, doc.page.height - 40).lineWidth(4).strokeColor('#d97706').stroke();
      doc.rect(28, 28, doc.page.width - 56, doc.page.height - 56).lineWidth(1).strokeColor('#475569').stroke();

      doc.font('Helvetica-Bold').fontSize(26).fillColor('#1e1b4b').text('INTERNSPHERE AI ACADEMIC ACCREDITATION', { align: 'center' });
      doc.moveDown(0.5);
      doc.font('Helvetica-Bold').fontSize(32).fillColor('#312e81').text('Certificate of Internship Excellence', { align: 'center' });
      doc.moveDown(0.8);

      doc.font('Helvetica').fontSize(14).fillColor('#64748b').text('This credential certifies that', { align: 'center' });
      doc.moveDown(0.5);
      doc.font('Helvetica-Bold').fontSize(28).fillColor('#4f46e5').text(data.studentName, { align: 'center' });
      doc.moveDown(0.5);

      doc.font('Helvetica').fontSize(14).fillColor('#334155').text(
        `has successfully completed the accredited internship program as a ${data.internshipTitle} at ${data.companyName} for a total duration of ${data.duration}.`,
        { align: 'center', width: 650 }
      );
      doc.moveDown(1.5);

      // Signatures & QR Section
      doc.font('Helvetica-Bold').fontSize(10).fillColor('#64748b').text(`Serial: ${data.serialNumber}`, 60, doc.page.height - 120);
      doc.font('Helvetica').fontSize(9).fillColor('#64748b').text(`Issue Date: ${data.issueDate}`, 60, doc.page.height - 105);

      // Add QR Image
      const qrBuffer = Buffer.from(qrDataUrl.replace(/^data:image\/png;base64,/, ''), 'base64');
      doc.image(qrBuffer, doc.page.width - 160, doc.page.height - 140, { width: 80 });

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
};
