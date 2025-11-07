import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StepperComponent } from '../../components/stepper/stepper.component';
import { FormStateService } from '../../services/form-state.service';

@Component({
  selector: 'app-parents',
  standalone: true,
  imports: [CommonModule, FormsModule, StepperComponent],
  template: `
    <app-stepper [currentStep]="6"></app-stepper>
    
    <div class="form-container">
      <h2>Angaben zu deinen Eltern</h2>
      <p class="intro">Wir benötigen einige Informationen über deine Eltern und das Kindergeld.</p>
      
      <form (ngSubmit)="onSubmit()">
        <div class="form-group">
          <label for="fatherName">Name des Vaters *</label>
          <input 
            type="text" 
            id="fatherName" 
            [(ngModel)]="formData.fatherName" 
            name="fatherName"
            placeholder="Vorname Nachname"
            required>
        </div>

        <div class="form-group">
          <label for="fatherAddress">Anschrift des Vaters *</label>
          <textarea 
            id="fatherAddress" 
            [(ngModel)]="formData.fatherAddress" 
            name="fatherAddress"
            rows="2"
            placeholder="Straße Hausnummer, PLZ Ort"
            required></textarea>
        </div>

        <div class="form-group">
          <label for="motherName">Name der Mutter *</label>
          <input 
            type="text" 
            id="motherName" 
            [(ngModel)]="formData.motherName" 
            name="motherName"
            placeholder="Vorname Nachname"
            required>
        </div>

        <div class="form-group">
          <label for="motherAddress">Anschrift der Mutter *</label>
          <textarea 
            id="motherAddress" 
            [(ngModel)]="formData.motherAddress" 
            name="motherAddress"
            rows="2"
            placeholder="Straße Hausnummer, PLZ Ort"
            required></textarea>
        </div>

        <div class="form-group">
          <label>Wer bezieht aktuell Kindergeld für dich? *</label>
          <div class="radio-group">
            <label class="radio-label">
              <input 
                type="radio" 
                name="childBenefitRecipient" 
                value="father"
                [(ngModel)]="formData.childBenefitRecipient">
              <span>Vater</span>
            </label>
            <label class="radio-label">
              <input 
                type="radio" 
                name="childBenefitRecipient" 
                value="mother"
                [(ngModel)]="formData.childBenefitRecipient">
              <span>Mutter</span>
            </label>
            <label class="radio-label">
              <input 
                type="radio" 
                name="childBenefitRecipient" 
                value="other"
                [(ngModel)]="formData.childBenefitRecipient">
              <span>Andere Person</span>
            </label>
          </div>
        </div>

        <div class="form-group" *ngIf="formData.childBenefitRecipient === 'other'">
          <label for="otherRecipientDetails">Name und Anschrift der Person</label>
          <textarea 
            id="otherRecipientDetails" 
            [(ngModel)]="formData.otherRecipientDetails" 
            name="otherRecipientDetails"
            rows="3"
            placeholder="Name, Straße, PLZ Ort"></textarea>
        </div>

        <div class="form-group">
          <label for="familyCashDeskLocation">Familienkasse (Ort)</label>
          <input 
            type="text" 
            id="familyCashDeskLocation" 
            [(ngModel)]="formData.familyCashDeskLocation" 
            name="familyCashDeskLocation"
            placeholder="z.B. Stuttgart">
          <small>Wo wurde das Kindergeld beantragt?</small>
        </div>

        <div class="form-group">
          <label for="childBenefitNumber1">Kindergeldnummer (falls bekannt)</label>
          <input 
            type="text" 
            id="childBenefitNumber1" 
            [(ngModel)]="formData.childBenefitNumber1" 
            name="childBenefitNumber1"
            placeholder="z.B. 123FK456789">
          <small>Steht auf Briefen der Familienkasse</small>
        </div>

        <div class="actions">
          <button type="button" class="btn-secondary" (click)="goBack()">Zurück</button>
          <button type="submit" class="btn-primary" [disabled]="!isValid()">Weiter</button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .form-container {
      background: white;
      border-radius: 14px;
      padding: 2rem;
      box-shadow: 0 10px 24px rgba(0,0,0,.08);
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
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      color: #2E5946;
      font-weight: 600;
    }

    .form-group input,
    .form-group textarea {
      width: 100%;
      padding: 0.75rem;
      border: 2px solid #e5e7eb;
      border-radius: 8px;
      font-size: 1rem;
      font-family: inherit;
      transition: border-color .2s ease, box-shadow .2s ease;
    }

    .form-group input:focus,
    .form-group textarea:focus {
      outline: none;
      border-color: #247BA0;
      box-shadow: 0 0 0 3px rgba(36, 123, 160, 0.1);
    }

    .form-group textarea {
      resize: vertical;
      min-height: 80px;
    }

    .form-group small {
      display: block;
      margin-top: 0.25rem;
      color: #6b7280;
      font-size: 0.875rem;
    }

    .radio-group {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .radio-label {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      cursor: pointer;
      padding: 0.75rem;
      border-radius: 8px;
      background: white;
      border: 2px solid #e5e7eb;
      transition: all .15s ease;
    }

    .radio-label:hover {
      background: #fffbf0;
      border-color: #FFD447;
    }

    .radio-label input[type="radio"] {
      width: 20px;
      height: 20px;
      cursor: pointer;
      accent-color: #F28C28;
    }

    .radio-label:has(input[type="radio"]:checked) {
      background: #fffbf0;
      border-color: #F28C28;
      box-shadow: 0 2px 8px rgba(242, 140, 40, 0.15);
    }

    .actions {
      display: flex;
      gap: 1rem;
      justify-content: space-between;
      margin-top: 2rem;
    }

    @media (max-width: 768px) {
      .form-container {
        padding: 1.5rem;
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
export class ParentsComponent implements OnInit {
  formData = {
    fatherName: '',
    fatherAddress: '',
    motherName: '',
    motherAddress: '',
    childBenefitRecipient: undefined as 'father' | 'mother' | 'other' | undefined,
    otherRecipientDetails: '',
    familyCashDeskLocation: '',
    childBenefitNumber1: ''
  };

  constructor(
    private router: Router,
    private formState: FormStateService
  ) {}

  ngOnInit(): void {
    const savedData = this.formState.getFormData();
    this.formData = {
      fatherName: savedData.fatherName || '',
      fatherAddress: savedData.fatherAddress || '',
      motherName: savedData.motherName || '',
      motherAddress: savedData.motherAddress || '',
      childBenefitRecipient: savedData.childBenefitRecipient,
      otherRecipientDetails: savedData.otherRecipientDetails || '',
      familyCashDeskLocation: savedData.familyCashDeskLocation || '',
      childBenefitNumber1: savedData.childBenefitNumber1 || ''
    };
  }

  isValid(): boolean {
    return !!(
      this.formData.fatherName &&
      this.formData.fatherAddress &&
      this.formData.motherName &&
      this.formData.motherAddress &&
      this.formData.childBenefitRecipient
    );
  }

  onSubmit(): void {
    if (this.isValid()) {
      this.formState.updateFormData(this.formData);
      this.formState.markStepCompleted(6);
      this.router.navigate(['/form/support']);
    }
  }

  goBack(): void {
    this.router.navigate(['/form/situation']);
  }
}

