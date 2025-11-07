import { Injectable } from '@angular/core';
import { PDFDocument } from 'pdf-lib';

@Injectable({
  providedIn: 'root'
})
export class PdfService {
  
  async generatePdf(formData: any): Promise<void> {
    try {
      // Erstelle ein neues PDF-Dokument
      const pdfDoc = await PDFDocument.create();
      
      // Füge eine Seite hinzu
      const page = pdfDoc.addPage([595, 842]); // A4 Größe
      const { width, height } = page.getSize();
      
      // Füge Text hinzu (vereinfachte Version - später mit Original-PDF-Formular)
      const font = await pdfDoc.embedFont('Helvetica');
      const fontSize = 12;
      
      let yPosition = height - 50;
      
      // Titel
      page.drawText('Kindergeld-Abzweigungsantrag', {
        x: 50,
        y: yPosition,
        size: 16,
        font: font,
      });
      
      yPosition -= 40;
      
      // Persönliche Daten
      page.drawText('Persönliche Daten:', {
        x: 50,
        y: yPosition,
        size: fontSize + 2,
        font: font,
      });
      
      yPosition -= 25;
      page.drawText(`Name: ${formData.firstName} ${formData.lastName}`, {
        x: 50,
        y: yPosition,
        size: fontSize,
        font: font,
      });
      
      yPosition -= 20;
      page.drawText(`Geburtsdatum: ${formData.birthDate}`, {
        x: 50,
        y: yPosition,
        size: fontSize,
        font: font,
      });
      
      yPosition -= 20;
      page.drawText(`Adresse: ${formData.address}`, {
        x: 50,
        y: yPosition,
        size: fontSize,
        font: font,
      });
      
      yPosition -= 20;
      page.drawText(`${formData.zipCode} ${formData.city}`, {
        x: 50,
        y: yPosition,
        size: fontSize,
        font: font,
      });
      
      yPosition -= 30;
      
      // Bankverbindung
      page.drawText('Bankverbindung:', {
        x: 50,
        y: yPosition,
        size: fontSize + 2,
        font: font,
      });
      
      yPosition -= 25;
      page.drawText(`IBAN: ${formData.iban}`, {
        x: 50,
        y: yPosition,
        size: fontSize,
        font: font,
      });
      
      yPosition -= 30;
      
      // Begründung
      page.drawText('Begründung:', {
        x: 50,
        y: yPosition,
        size: fontSize + 2,
        font: font,
      });
      
      yPosition -= 25;
      // Text umbrechen falls zu lang
      const reasonLines = this.wrapText(formData.reason || '', 80);
      for (const line of reasonLines) {
        if (yPosition < 50) {
          // Neue Seite falls nötig
          const newPage = pdfDoc.addPage([595, 842]);
          yPosition = newPage.getSize().height - 50;
        }
        page.drawText(line, {
          x: 50,
          y: yPosition,
          size: fontSize,
          font: font,
        });
        yPosition -= 20;
      }
      
      // Generiere PDF als Blob
      const pdfBytes = await pdfDoc.save();
      
      // Erstelle Download-Link
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `kindergeld-abzweigungsantrag-${formData.lastName || 'antrag'}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      throw new Error('Fehler beim Erstellen des PDFs');
    }
  }
  
  private wrapText(text: string, maxLength: number): string[] {
    const words = text.split(' ');
    const lines: string[] = [];
    let currentLine = '';
    
    for (const word of words) {
      if ((currentLine + word).length <= maxLength) {
        currentLine += (currentLine ? ' ' : '') + word;
      } else {
        if (currentLine) {
          lines.push(currentLine);
        }
        currentLine = word;
      }
    }
    
    if (currentLine) {
      lines.push(currentLine);
    }
    
    return lines;
  }
}

