import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StepperComponent } from '../../components/stepper/stepper.component';
import { FormStateService } from '../../services/form-state.service';

@Component({
  selector: 'app-personal',
  standalone: true,
  imports: [CommonModule, FormsModule, StepperComponent],
  template: `
    <app-stepper [currentStep]="2"></app-stepper>
    
    <div class="form-container">
      <h2>Persönliche Daten</h2>
      <p class="intro">Bitte gib deine persönlichen Daten ein.</p>
      
      <form (ngSubmit)="onSubmit()">
        <div class="form-group">
          <label for="firstName">Vorname *</label>
          <input 
            type="text" 
            id="firstName" 
            [(ngModel)]="formData.firstName" 
            name="firstName"
            required>
        </div>

        <div class="form-group">
          <label for="lastName">Nachname *</label>
          <input 
            type="text" 
            id="lastName" 
            [(ngModel)]="formData.lastName" 
            name="lastName"
            required>
        </div>

        <div class="form-group">
          <label for="birthDate">Geburtsdatum *</label>
          <input 
            type="date" 
            id="birthDate" 
            [(ngModel)]="formData.birthDate" 
            name="birthDate"
            required>
        </div>

        <div class="form-group">
          <label for="phone">Telefonnummer (optional)</label>
          <input 
            type="tel" 
            id="phone" 
            [(ngModel)]="formData.phone" 
            name="phone"
            placeholder="z.B. 0176 12345678">
        </div>

        <div class="form-group">
          <label for="taxId">Steuer-ID *</label>
          <input 
            type="text" 
            id="taxId" 
            [(ngModel)]="formData.taxId" 
            name="taxId"
            placeholder="11-stellige Nummer (z.B. 12345678901)"
            maxlength="11"
            required
            pattern="[0-9]{11}">
          <small>Die Steuer-ID besteht aus 11 Ziffern ohne Leerzeichen</small>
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

    .form-group input {
      width: 100%;
      padding: 0.75rem;
      border: 2px solid #e5e7eb;
      border-radius: 8px;
      font-size: 1rem;
      transition: border-color .2s ease, box-shadow .2s ease;
    }

    .form-group input:focus {
      outline: none;
      border-color: #247BA0;
      box-shadow: 0 0 0 3px rgba(36, 123, 160, 0.1);
    }

    .form-group small {
      display: block;
      margin-top: 0.25rem;
      color: #6b7280;
      font-size: 0.875rem;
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
export class PersonalComponent implements OnInit {
  formData = {
    firstName: '',
    lastName: '',
    birthDate: '',
    phone: '',
    taxId: ''
  };

  constructor(
    private router: Router,
    private formState: FormStateService
  ) {}

  ngOnInit(): void {
    const savedData = this.formState.getFormData();
    this.formData = {
      firstName: savedData.firstName || '',
      lastName: savedData.lastName || '',
      birthDate: savedData.birthDate || '',
      phone: savedData.phone || '',
      taxId: savedData.taxId || ''
    };
  }

  isValid(): boolean {
    const taxIdValid = this.formData.taxId && /^[0-9]{11}$/.test(this.formData.taxId);
    return !!(
      this.formData.firstName &&
      this.formData.lastName &&
      this.formData.birthDate &&
      taxIdValid
    );
  }

  onSubmit(): void {
    if (this.isValid()) {
      this.formState.updateFormData(this.formData);
      this.formState.markStepCompleted(2);
      this.router.navigate(['/form/address']);
    }
  }

  goBack(): void {
    this.router.navigate(['/check']);
  }
}

