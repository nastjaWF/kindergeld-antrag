import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StepperComponent } from '../components/stepper/stepper.component';
import { FormStateService } from '../services/form-state.service';
import { FormData } from '../models/pdf-field-mapping';

@Component({
  selector: 'app-review',
  standalone: true,
  imports: [CommonModule, StepperComponent],
  template: `
    <app-stepper [currentStep]="9"></app-stepper>
    
    <div class="review-container">
      <h2>Übersicht</h2>
      <p class="intro">Bitte überprüfe deine Angaben, bevor wir das PDF erstellen.</p>
      
      <div class="review-section">
        <h3>Persönliche Daten</h3>
        <div class="review-item">
          <strong>Name:</strong> {{ formData.firstName }} {{ formData.lastName }}
        </div>
        <div class="review-item">
          <strong>Geburtsdatum:</strong> {{ formatDate(formData.birthDate!) }}
        </div>
        <div class="review-item" *ngIf="formData.phone">
          <strong>Telefon:</strong> {{ formData.phone }}
        </div>
        <div class="review-item" *ngIf="formData.taxId">
          <strong>Steuer-ID:</strong> {{ formatTaxId(formData.taxId) }}
        </div>
      </div>

      <div class="review-section">
        <h3>Adresse</h3>
        <div class="review-item">
          <strong>Adresse:</strong> {{ formData.address }}, {{ formData.zipCode }} {{ formData.city }}
        </div>
        <div class="review-item" *ngIf="formData.livingSituation">
          <strong>Wohnsituation:</strong> {{ getLivingSituationLabel(formData.livingSituation) }}
        </div>
      </div>

      <div class="review-section">
        <h3>Bankverbindung</h3>
        <div class="review-item">
          <strong>IBAN:</strong> {{ formData.iban }}
        </div>
        <div class="review-item" *ngIf="formData.bic">
          <strong>BIC:</strong> {{ formData.bic }}
        </div>
        <div class="review-item" *ngIf="formData.bank">
          <strong>Bank:</strong> {{ formData.bank }}
        </div>
        <div class="review-item" *ngIf="formData.accountHolder">
          <strong>Kontoinhaber:</strong> {{ formData.accountHolder }}
        </div>
      </div>

      <div class="review-section" *ngIf="formData.situation">
        <h3>Situation</h3>
        <div class="review-item">
          <strong>Was machst du gerade:</strong> {{ getSituationLabel(formData.situation) }}
        </div>
      </div>

      <div class="review-section" *ngIf="formData.fatherName || formData.motherName || formData.childBenefitRecipient">
        <h3>Eltern & Kindergeld</h3>
        <div class="review-item" *ngIf="formData.fatherName">
          <strong>Vater:</strong> {{ formData.fatherName }}<br>
          <small *ngIf="formData.fatherAddress">{{ formData.fatherAddress }}</small>
        </div>
        <div class="review-item" *ngIf="formData.motherName">
          <strong>Mutter:</strong> {{ formData.motherName }}<br>
          <small *ngIf="formData.motherAddress">{{ formData.motherAddress }}</small>
        </div>
        <div class="review-item" *ngIf="formData.childBenefitRecipient">
          <strong>Kindergeld bezieht:</strong> {{ getBenefitRecipientLabel(formData.childBenefitRecipient) }}
        </div>
        <div class="review-item" *ngIf="formData.childBenefitRecipient === 'other' && formData.otherRecipientDetails">
          <strong>Andere Person:</strong> {{ formData.otherRecipientDetails }}
        </div>
        <div class="review-item" *ngIf="formData.familyCashDeskLocation">
          <strong>Familienkasse:</strong> {{ formData.familyCashDeskLocation }}
        </div>
        <div class="review-item" *ngIf="formData.childBenefitNumber1">
          <strong>Kindergeldnummer:</strong> {{ formData.childBenefitNumber1 }}
        </div>
      </div>

      <div class="review-section" *ngIf="formData.fatherSupport !== undefined || formData.motherSupport !== undefined">
        <h3>Unterhalt</h3>
        <div class="review-item" *ngIf="formData.fatherSupport !== undefined">
          <strong>Unterhalt vom Vater:</strong> 
          {{ formData.fatherSupport ? formData.fatherSupportAmount + ' €/Monat' : 'Nein' }}
        </div>
        <div class="review-item" *ngIf="formData.motherSupport !== undefined">
          <strong>Unterhalt von der Mutter:</strong> 
          {{ formData.motherSupport ? formData.motherSupportAmount + ' €/Monat' : 'Nein' }}
        </div>
      </div>

      <div class="review-section" *ngIf="formData.documentsStatus">
        <h3>Nachweise</h3>
        <div class="review-item">
          <strong>Status:</strong> {{ getDocumentsLabel(formData.documentsStatus) }}
        </div>
      </div>

      <div class="actions">
        <button class="btn-secondary" (click)="goBack()">Zurück bearbeiten</button>
        <button class="btn-primary" (click)="proceedToDownload()">PDF erstellen</button>
      </div>
    </div>
  `,
  styles: [`
    .review-container {
      background: white;
      border-radius: 14px;
      padding: 2rem;
      box-shadow: 0 10px 24px rgba(0,0,0,.08);
      animation: fadeIn .3s ease;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    h2 {
      color: #247BA0;
      margin-bottom: 0.5rem;
      font-size: 2rem;
    }

    .intro {
      color: #6b7280;
      margin-bottom: 2rem;
      font-size: 1.05rem;
      line-height: 1.6;
    }

    .review-section {
      margin-bottom: 1.5rem;
      padding: 1.5rem;
      background: #f9fafb;
      border-radius: 12px;
      border-left: 6px solid #FFD447;
      box-shadow: 0 4px 12px rgba(0,0,0,.08);
      transition: transform .18s ease, box-shadow .18s ease;
    }

    .review-section:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(0,0,0,.12);
    }

    .review-section h3 {
      color: #2E5946;
      margin-bottom: 1rem;
      font-size: 1.2rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .review-section h3::before {
      content: '✓';
      display: flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      background: #F28C28;
      color: white;
      border-radius: 50%;
      font-size: 0.9rem;
      font-weight: 900;
    }

    .review-item {
      margin-bottom: 0.75rem;
      color: #1f2937;
      line-height: 1.6;
      font-size: 1rem;
    }

    .review-item:last-child {
      margin-bottom: 0;
    }

    .review-item strong {
      color: #2E5946;
      margin-right: 0.5rem;
      font-weight: 700;
    }

    .actions {
      display: flex;
      gap: 1rem;
      justify-content: space-between;
      margin-top: 2rem;
      flex-wrap: wrap;
    }

    @media (max-width: 768px) {
      .review-container {
        padding: 1.5rem;
      }

      h2 {
        font-size: 1.5rem;
      }

      .actions {
        flex-direction: column-reverse;
      }

      .btn-primary,
      .btn-secondary {
        width: 100%;
      }
    }
  `]
})
export class ReviewComponent implements OnInit {
  formData: Partial<FormData> = {};

  constructor(
    private router: Router,
    private formState: FormStateService
  ) {}

  ngOnInit(): void {
    this.formData = this.formState.getFormData();
    
    // Wenn keine Daten vorhanden, zurück zum Start
    if (!this.formData.firstName) {
      this.router.navigate(['/check']);
    }
  }

  formatDate(dateString: string): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('de-DE');
  }

  getSituationLabel(situation: string): string {
    const labels: { [key: string]: string } = {
      'school': 'Schulausbildung',
      'apprenticeship': 'Berufsausbildung',
      'university': 'Studium',
      'training-search': 'Ausbildungssuche',
      'volunteer': 'Freiwilligendienst',
      'job-search': 'Arbeitssuche',
      'transition': 'Übergangszeit',
      'disability': 'Behinderung'
    };
    return labels[situation] || situation;
  }

  getBenefitRecipientLabel(recipient: string): string {
    const labels: { [key: string]: string } = {
      'father': 'Vater',
      'mother': 'Mutter',
      'other': 'Andere Person'
    };
    return labels[recipient] || recipient;
  }

  getDocumentsLabel(status: string): string {
    const labels: { [key: string]: string } = {
      'attached': 'Füge ich diesem Antrag bei',
      'already-submitted': 'Liegen der Familienkasse bereits vor',
      'will-submit': 'Reiche ich später nach'
    };
    return labels[status] || status;
  }

  getLivingSituationLabel(situation: string): string {
    const labels: { [key: string]: string } = {
      'own-apartment': 'Ich wohne in meiner eigenen Wohnung',
      'own-apartment-parents-house': 'Ich wohne in meiner eigenen Wohnung aber im gleichen Haus wie meine Eltern'
    };
    return labels[situation] || situation;
  }

  formatTaxId(taxId: string): string {
    if (!taxId || taxId.length !== 11) return taxId;
    // Format: 12 345 678 901
    return `${taxId.substring(0, 2)} ${taxId.substring(2, 5)} ${taxId.substring(5, 8)} ${taxId.substring(8, 11)}`;
  }

  goBack(): void {
    this.router.navigate(['/form/documents']);
  }

  proceedToDownload(): void {
    this.formState.markStepCompleted(9);
    this.router.navigate(['/download']);
  }
}
