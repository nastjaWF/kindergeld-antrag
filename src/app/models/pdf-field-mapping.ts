/**
 * Mapping zwischen unseren Formularfeldern und den PDF-Feldern
 */
export interface FormData {
  // Persönliche Daten
  firstName: string;
  lastName: string;
  birthDate: string;
  address: string;
  zipCode: string;
  city: string;
  phone?: string;
  taxId: string; // Pflichtfeld
  
  // Bankverbindung
  iban: string;
  bic: string; // Pflichtfeld
  bank: string; // Pflichtfeld
  accountHolder: string; // Pflichtfeld
  
  // Wohnsituation
  livingSituation?: 'own-apartment' | 'own-apartment-parents-house';
  
  // Voraussetzungen (nur eine kann true sein)
  situation?: 'school' | 'apprenticeship' | 'university' | 'job-search' | 'training-search' | 'volunteer' | 'transition' | 'disability';
  
  // Eltern
  fatherName: string; // Pflichtfeld
  fatherAddress: string; // Pflichtfeld
  motherName: string; // Pflichtfeld
  motherAddress: string; // Pflichtfeld
  
  // Kindergeld-Bezug
  childBenefitRecipient?: 'father' | 'mother' | 'other';
  otherRecipientDetails?: string;
  familyCashDeskLocation?: string; // Familienkasse
  childBenefitNumber1?: string;
  childBenefitNumber2?: string;
  
  // Unterhalt
  fatherSupport?: boolean;
  fatherSupportAmount?: number;
  motherSupport?: boolean;
  motherSupportAmount?: number;
  
  // Nachweise
  documentsStatus?: 'attached' | 'already-submitted' | 'will-submit';
  
  // Begründung (optional, falls wir es noch brauchen)
  reason?: string;
}

export const PDF_FIELD_MAPPING = {
  // Kindergeldnummer oben (über Steuer-ID)
  childBenefitNumberTop: 'topmostSubform[0].Page1[0].KG-Nr[0]',
  
  // Persönliche Daten
  lastName: 'topmostSubform[0].Page1[0].Punkt-Antragsteller[0].Familienname[0]',
  firstName: 'topmostSubform[0].Page1[0].Punkt-Antragsteller[0].Vorname[0]',
  birthDate: 'topmostSubform[0].Page1[0].Punkt-Antragsteller[0].Geburtsdatum[0]',
  address: 'topmostSubform[0].Page1[0].Punkt-Antragsteller[0].Anschrift[0]',
  phone: 'topmostSubform[0].Page1[0].Telefon[0]',
  
  // Steuer-ID (aufgeteilt in 4 Felder: 12 345 678 901 → 12|345|678|901)
  taxId1: 'topmostSubform[0].Page1[0].Steuernummer[0].Steuer-ID-1[0]',
  taxId2: 'topmostSubform[0].Page1[0].Steuernummer[0].Steuer-ID-2[0]',
  taxId3: 'topmostSubform[0].Page1[0].Steuernummer[0].Steuer-ID-3[0]',
  taxId4: 'topmostSubform[0].Page1[0].Steuernummer[0].Steuer-ID-4[0]',
  
  // Bankverbindung
  iban: 'topmostSubform[0].Page1[0].Punkt-Bankverbind[0].Gruppe-IBAN[0].IBAN[0]',
  bic: 'topmostSubform[0].Page1[0].Punkt-Bankverbind[0].Gruppe-Bank[0].BIC[0]',
  bank: 'topmostSubform[0].Page1[0].Punkt-Bankverbind[0].Gruppe-Bank[0].Bank[0]',
  accountHolder: 'topmostSubform[0].Page1[0].Punkt-Bankverbind[0].Kontoinhaber[0]',
  
  // Wohnsituation
  livingSituationYes: 'topmostSubform[0].Page1[0].Punkt-Wohnung[0].Wohnung-ja[0]',
  livingSituationNo: 'topmostSubform[0].Page1[0].Punkt-Wohnung[0].Wohnung-nein[0]',
  
  // Voraussetzungen (Checkboxen)
  situationSchool: 'topmostSubform[0].Page1[0].Punkt-Voraussetz[0].Schulausbildung[0]',
  situationApprenticeship: 'topmostSubform[0].Page1[0].Punkt-Voraussetz[0].Berufsausbildung[0]',
  situationUniversity: 'topmostSubform[0].Page1[0].Punkt-Voraussetz[0].Studium[0]',
  situationTrainingSearch: 'topmostSubform[0].Page1[0].Punkt-Voraussetz[0].Ausbildungssuche[0]',
  situationVolunteer: 'topmostSubform[0].Page1[0].Punkt-Voraussetz[0].Freiwilligendienst[0]',
  situationJobSearch: 'topmostSubform[0].Page1[0].Punkt-Voraussetz[0].Arbeitssuche[0]',
  situationTransition: 'topmostSubform[0].Page1[0].Punkt-Voraussetz[0].Übergangszeit[0]',
  situationDisability: 'topmostSubform[0].Page1[0].Punkt-Voraussetz[0].Behinderung[0]',
  
  // Nachweise
  documentsAttached: 'topmostSubform[0].Page1[0].Punkt-Nachweise[0].beigefügt[0]',
  documentsSubmitted: 'topmostSubform[0].Page1[0].Punkt-Nachweise[0].liegen-bereits-vor[0]',
  documentsLater: 'topmostSubform[0].Page1[0].Punkt-Nachweise[0].werden-nachgereicht[0]',
  
  // Eltern (Seite 2)
  fatherName: 'topmostSubform[0].Page2[0].Angaben-Eltern[0].Angaben-Vater[0]',
  motherName: 'topmostSubform[0].Page2[0].Angaben-Eltern[0].Angaben-Mutter[0]',
  
  // Kindergeld-Bezug
  benefitRecipientFather: 'topmostSubform[0].Page2[0].Punkt-KG-Bezug[0].KG-Vater[0]',
  benefitRecipientMother: 'topmostSubform[0].Page2[0].Punkt-KG-Bezug[0].KG-Mutter[0]',
  benefitRecipientOther: 'topmostSubform[0].Page2[0].Punkt-KG-Bezug[0].KG-sonst-Person[0]',
  otherRecipientDetails: 'topmostSubform[0].Page2[0].Punkt-KG-Bezug[0].Angaben-sonst-Person[0]',
  familyCashDesk: 'topmostSubform[0].Page2[0].Punkt-KG-Bezug[0].KG-Bezug-FamKa[0]',
  benefitNumber1: 'topmostSubform[0].Page2[0].Punkt-KG-Bezug[0].KG-Nr-1[0]',
  benefitNumber2: 'topmostSubform[0].Page2[0].Punkt-KG-Bezug[0].KG-Nr-2[0]',
  
  // Unterhalt Vater
  fatherSupportNo: 'topmostSubform[0].Page2[0].Unterhalt-Vater[0].Vater-UH-nein[0]',
  fatherSupportYes: 'topmostSubform[0].Page2[0].Unterhalt-Vater[0].Vater-UH-ja[0]',
  fatherSupportAmount: 'topmostSubform[0].Page2[0].Unterhalt-Vater[0].Vater-UH-Euro[0]',
  
  // Unterhalt Mutter
  motherSupportNo: 'topmostSubform[0].Page2[0].Unterhalt-Mutter[0].Mutter-UH-nein[0]',
  motherSupportYes: 'topmostSubform[0].Page2[0].Unterhalt-Mutter[0].Mutter-UH-ja[0]',
  motherSupportAmount: 'topmostSubform[0].Page2[0].Unterhalt-Mutter[0].Mutter-UH-Euro[0]',
  
  // Datum & Unterschrift
  signatureDate: 'topmostSubform[0].Page2[0].Punkt-Unterschrift[0].Datum-Unterschrift[0]'
};

