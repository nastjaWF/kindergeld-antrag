import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StepperComponent } from '../../components/stepper/stepper.component';
import { FormStateService } from '../../services/form-state.service';

@Component({
  selector: 'app-bank',
  standalone: true,
  imports: [CommonModule, FormsModule, StepperComponent],
  template: `
    <app-stepper [currentStep]="4"></app-stepper>
    
    <div class="form-container">
      <h2>Bankverbindung</h2>
      <p class="intro">Auf dieses Konto soll das Kindergeld überwiesen werden.</p>
      
      <form (ngSubmit)="onSubmit()">
        <div class="form-group">
          <label for="iban">IBAN *</label>
          <input 
            type="text" 
            id="iban" 
            [(ngModel)]="formData.iban" 
            name="iban"
            placeholder="DE89 3704 0044 0532 0130 00"
            pattern="[A-Z]{2}[0-9]{2}[A-Z0-9]{1,30}"
            maxlength="34"
            required>
          <small>Die IBAN findest du auf deiner Bankkarte oder im Online-Banking</small>
        </div>

        <div class="form-group">
          <label for="bic">BIC *</label>
          <input 
            type="text" 
            id="bic" 
            [(ngModel)]="formData.bic" 
            name="bic"
            placeholder="z.B. COBADEFFXXX"
            maxlength="11"
            required>
        </div>

        <div class="form-group">
          <label for="bank">Name der Bank *</label>
          <input 
            type="text" 
            id="bank" 
            [(ngModel)]="formData.bank" 
            name="bank"
            placeholder="z.B. Sparkasse Stuttgart"
            required>
        </div>

        <div class="form-group">
          <label for="accountHolder">Kontoinhaber *</label>
          <input 
            type="text" 
            id="accountHolder" 
            [(ngModel)]="formData.accountHolder" 
            name="accountHolder"
            placeholder="Vor- und Nachname des Kontoinhabers"
            required>
          <small>Bitte den Namen angeben, auf den das Konto läuft</small>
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
export class BankComponent implements OnInit {
  formData = {
    iban: '',
    bic: '',
    bank: '',
    accountHolder: ''
  };

  constructor(
    private router: Router,
    private formState: FormStateService
  ) {}

  ngOnInit(): void {
    const savedData = this.formState.getFormData();
    this.formData = {
      iban: savedData.iban || '',
      bic: savedData.bic || '',
      bank: savedData.bank || '',
      accountHolder: savedData.accountHolder || ''
    };
  }

  isValid(): boolean {
    const ibanValid = this.formData.iban && /^[A-Z]{2}[0-9]{2}[A-Z0-9]{1,30}$/.test(this.formData.iban.replace(/\s/g, ''));
    return !!(
      ibanValid &&
      this.formData.bic &&
      this.formData.bank &&
      this.formData.accountHolder
    );
  }

  onSubmit(): void {
    if (this.isValid()) {
      this.formState.updateFormData(this.formData);
      this.formState.markStepCompleted(4);
      this.router.navigate(['/form/situation']);
    }
  }

  goBack(): void {
    this.router.navigate(['/form/address']);
  }
}

