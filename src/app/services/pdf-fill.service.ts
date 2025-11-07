import { Injectable } from '@angular/core';
import { PDFDocument, PDFCheckBox, PDFTextField } from 'pdf-lib';
import { FormData, PDF_FIELD_MAPPING } from '../models/pdf-field-mapping';

@Injectable({
  providedIn: 'root'
})
export class PdfFillService {
  
  /**
   * Lädt das PDF, befüllt alle Felder und gibt es zum Download zurück
   */
  async fillAndDownloadPdf(formData: FormData): Promise<void> {
    try {
      // Lade das PDF
      const pdfPath = '/pdf/antraganteiligeskindergeld_ba031880.pdf';
      const response = await fetch(pdfPath, {
        cache: 'no-store',
        headers: {
          'Cache-Control': 'no-cache'
        }
      });
      const pdfBytes = await response.arrayBuffer();
      
      // Parse das PDF
      const pdfDoc = await PDFDocument.load(pdfBytes, {
        updateMetadata: false,
        ignoreEncryption: true,
        throwOnInvalidObject: false
      });
      
      // Hole das Formular
      const form = pdfDoc.getForm();
      
      // SEITE 1 - Kindergeldnummer oben eintragen
      if (formData.childBenefitNumber1) {
        this.fillTextField(form, PDF_FIELD_MAPPING.childBenefitNumberTop, formData.childBenefitNumber1);
      }
      
      // Persönliche Daten
      this.fillTextField(form, PDF_FIELD_MAPPING.lastName, formData.lastName);
      this.fillTextField(form, PDF_FIELD_MAPPING.firstName, formData.firstName);
      this.fillTextField(form, PDF_FIELD_MAPPING.birthDate, this.formatDate(formData.birthDate));
      
      // Adresse kombinieren (da PDF nur ein Feld hat)
      const fullAddress = `${formData.address}, ${formData.zipCode} ${formData.city}`;
      this.fillTextField(form, PDF_FIELD_MAPPING.address, fullAddress);
      
      if (formData.phone) {
        this.fillTextField(form, PDF_FIELD_MAPPING.phone, formData.phone);
      }
      
      // Steuer-ID aufteilen in 4 Felder (Format: 12 345 678 901)
      if (formData.taxId && formData.taxId.length === 11) {
        const taxIdParts = this.splitTaxId(formData.taxId);
        this.fillTextField(form, PDF_FIELD_MAPPING.taxId1, taxIdParts[0]);
        this.fillTextField(form, PDF_FIELD_MAPPING.taxId2, taxIdParts[1]);
        this.fillTextField(form, PDF_FIELD_MAPPING.taxId3, taxIdParts[2]);
        this.fillTextField(form, PDF_FIELD_MAPPING.taxId4, taxIdParts[3]);
      }
      
      // Bankverbindung
      this.fillTextField(form, PDF_FIELD_MAPPING.iban, formData.iban);
      this.fillTextField(form, PDF_FIELD_MAPPING.bic, formData.bic);
      this.fillTextField(form, PDF_FIELD_MAPPING.bank, formData.bank);
      this.fillTextField(form, PDF_FIELD_MAPPING.accountHolder, formData.accountHolder);
      
      // Wohnsituation (beide Optionen haben eigene Wohnung, also immer Ja)
      if (formData.livingSituation) {
        this.fillCheckbox(form, PDF_FIELD_MAPPING.livingSituationYes, true);
        this.fillCheckbox(form, PDF_FIELD_MAPPING.livingSituationNo, false);
      }
      
      // Voraussetzungen (Situation)
      this.fillCheckbox(form, PDF_FIELD_MAPPING.situationSchool, formData.situation === 'school');
      this.fillCheckbox(form, PDF_FIELD_MAPPING.situationApprenticeship, formData.situation === 'apprenticeship');
      this.fillCheckbox(form, PDF_FIELD_MAPPING.situationUniversity, formData.situation === 'university');
      this.fillCheckbox(form, PDF_FIELD_MAPPING.situationTrainingSearch, formData.situation === 'training-search');
      this.fillCheckbox(form, PDF_FIELD_MAPPING.situationVolunteer, formData.situation === 'volunteer');
      this.fillCheckbox(form, PDF_FIELD_MAPPING.situationJobSearch, formData.situation === 'job-search');
      this.fillCheckbox(form, PDF_FIELD_MAPPING.situationTransition, formData.situation === 'transition');
      this.fillCheckbox(form, PDF_FIELD_MAPPING.situationDisability, formData.situation === 'disability');
      
      // Nachweise
      this.fillCheckbox(form, PDF_FIELD_MAPPING.documentsAttached, formData.documentsStatus === 'attached');
      this.fillCheckbox(form, PDF_FIELD_MAPPING.documentsSubmitted, formData.documentsStatus === 'already-submitted');
      this.fillCheckbox(form, PDF_FIELD_MAPPING.documentsLater, formData.documentsStatus === 'will-submit');
      
      // SEITE 2 - Eltern & Unterhalt (Name + Adresse kombiniert, ohne Zeilenumbruch)
      const fatherInfo = `${formData.fatherName}, ${formData.fatherAddress}`;
      this.fillTextField(form, PDF_FIELD_MAPPING.fatherName, fatherInfo);
      
      const motherInfo = `${formData.motherName}, ${formData.motherAddress}`;
      this.fillTextField(form, PDF_FIELD_MAPPING.motherName, motherInfo);
      
      // Kindergeld-Bezug
      this.fillCheckbox(form, PDF_FIELD_MAPPING.benefitRecipientFather, formData.childBenefitRecipient === 'father');
      this.fillCheckbox(form, PDF_FIELD_MAPPING.benefitRecipientMother, formData.childBenefitRecipient === 'mother');
      this.fillCheckbox(form, PDF_FIELD_MAPPING.benefitRecipientOther, formData.childBenefitRecipient === 'other');
      
      if (formData.otherRecipientDetails) {
        this.fillTextField(form, PDF_FIELD_MAPPING.otherRecipientDetails, formData.otherRecipientDetails);
      }
      if (formData.familyCashDeskLocation) {
        this.fillTextField(form, PDF_FIELD_MAPPING.familyCashDesk, formData.familyCashDeskLocation);
      }
      
      // Kindergeldnummer unten aufteilen (Format: 123FK456789 → 123 | FK (vorgedruckt) | 456789)
      if (formData.childBenefitNumber1) {
        const parts = this.splitChildBenefitNumber(formData.childBenefitNumber1);
        this.fillTextField(form, PDF_FIELD_MAPPING.benefitNumber1, parts.beforeFK);
        this.fillTextField(form, PDF_FIELD_MAPPING.benefitNumber2, parts.afterFK);
      }
      
      // Unterhalt Vater
      if (formData.fatherSupport !== undefined) {
        this.fillCheckbox(form, PDF_FIELD_MAPPING.fatherSupportNo, !formData.fatherSupport);
        this.fillCheckbox(form, PDF_FIELD_MAPPING.fatherSupportYes, formData.fatherSupport);
        if (formData.fatherSupport && formData.fatherSupportAmount) {
          this.fillTextField(form, PDF_FIELD_MAPPING.fatherSupportAmount, formData.fatherSupportAmount.toString());
        }
      }
      
      // Unterhalt Mutter
      if (formData.motherSupport !== undefined) {
        this.fillCheckbox(form, PDF_FIELD_MAPPING.motherSupportNo, !formData.motherSupport);
        this.fillCheckbox(form, PDF_FIELD_MAPPING.motherSupportYes, formData.motherSupport);
        if (formData.motherSupport && formData.motherSupportAmount) {
          this.fillTextField(form, PDF_FIELD_MAPPING.motherSupportAmount, formData.motherSupportAmount.toString());
        }
      }
      
      // Datum (heutiges Datum)
      const today = new Date().toLocaleDateString('de-DE');
      this.fillTextField(form, PDF_FIELD_MAPPING.signatureDate, today);
      
      // Generiere PDF
      const filledPdfBytes = await pdfDoc.save();
      
      // Download
      const blob = new Blob([filledPdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `kindergeld-abzweigungsantrag-${formData.lastName || 'ausgefuellt'}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
    } catch (error) {
      console.error('Error filling PDF:', error);
      throw new Error('Fehler beim Ausfüllen des PDFs');
    }
  }
  
  /**
   * Hilfsmethode: Textfeld befüllen
   */
  private fillTextField(form: any, fieldName: string, value: string): void {
    try {
      const field = form.getTextField(fieldName);
      field.setText(value || '');
    } catch (error) {
      console.warn(`Konnte Feld '${fieldName}' nicht befüllen:`, error);
    }
  }
  
  /**
   * Hilfsmethode: Checkbox befüllen
   */
  private fillCheckbox(form: any, fieldName: string, checked: boolean): void {
    try {
      const field = form.getCheckBox(fieldName);
      if (checked) {
        field.check();
      } else {
        field.uncheck();
      }
    } catch (error) {
      console.warn(`Konnte Checkbox '${fieldName}' nicht befüllen:`, error);
    }
  }
  
  /**
   * Formatiert Datum für PDF (TT.MM.JJJJ)
   */
  private formatDate(dateString: string): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
  }
  
  /**
   * Teilt Steuer-ID in 4 Teile (Format: 12 345 678 901)
   */
  private splitTaxId(taxId: string): string[] {
    // Entferne Leerzeichen und andere Zeichen
    const cleaned = taxId.replace(/\s/g, '');
    
    if (cleaned.length !== 11) {
      console.warn('Steuer-ID sollte 11 Stellen haben');
      return [cleaned, '', '', ''];
    }
    
    return [
      cleaned.substring(0, 2),   // 12
      cleaned.substring(2, 5),   // 345
      cleaned.substring(5, 8),   // 678
      cleaned.substring(8, 11)   // 901
    ];
  }

  /**
   * Teilt Kindergeldnummer in 2 Teile (Format: 123FK456789 → 123 und 456789)
   * FK ist im PDF vorgedruckt
   */
  private splitChildBenefitNumber(number: string): { beforeFK: string; afterFK: string } {
    // Entferne Leerzeichen
    const cleaned = number.replace(/\s/g, '').toUpperCase();
    
    // Suche nach FK
    const fkIndex = cleaned.indexOf('FK');
    
    if (fkIndex === -1) {
      // Kein FK gefunden, versuche zu raten (falls nur Zahlen)
      console.warn('Kindergeldnummer enthält kein "FK". Format sollte z.B. 123FK456789 sein.');
      return { beforeFK: cleaned, afterFK: '' };
    }
    
    return {
      beforeFK: cleaned.substring(0, fkIndex),
      afterFK: cleaned.substring(fkIndex + 2) // +2 für "FK"
    };
  }
}

