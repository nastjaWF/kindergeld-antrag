import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StepperComponent } from '../../components/stepper/stepper.component';
import { FormStateService } from '../../services/form-state.service';

@Component({
  selector: 'app-address',
  standalone: true,
  imports: [CommonModule, FormsModule, StepperComponent],
  template: `
    <app-stepper [currentStep]="3"></app-stepper>
    
    <div class="form-container">
      <h2>Adresse</h2>
      <p class="intro">Wo wohnst du aktuell?</p>
      
      <form (ngSubmit)="onSubmit()">
        <div class="form-group">
          <label for="address">Straße und Hausnummer *</label>
          <input 
            type="text" 
            id="address" 
            [(ngModel)]="formData.address" 
            name="address"
            placeholder="z.B. Musterstraße 123"
            required>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="zipCode">Postleitzahl *</label>
            <input 
              type="text" 
              id="zipCode" 
              [(ngModel)]="formData.zipCode" 
              name="zipCode"
              maxlength="5"
              pattern="[0-9]{5}"
              placeholder="12345"
              required>
            <small>5-stellige Postleitzahl</small>
          </div>

          <div class="form-group">
            <label for="city">Ort *</label>
            <input 
              type="text" 
              id="city" 
              [(ngModel)]="formData.city" 
              name="city"
              required>
          </div>
        </div>

        <div class="form-group">
          <label>Wie wohnst du? *</label>
          <div class="radio-group">
            <label class="radio-label">
              <input 
                type="radio" 
                name="livesAlone" 
                value="own-apartment"
                [(ngModel)]="formData.livingSituation">
              <span>Ich wohne in meiner eigenen Wohnung</span>
            </label>
            <label class="radio-label">
              <input 
                type="radio" 
                name="livesAlone" 
                value="own-apartment-parents-house"
                [(ngModel)]="formData.livingSituation">
              <span>Ich wohne in meiner eigenen Wohnung aber im gleichen Haus wie meine Eltern</span>
            </label>
          </div>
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

    .form-row {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: 1rem;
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

    .form-group input[type="text"] {
      width: 100%;
      padding: 0.75rem;
      border: 2px solid #e5e7eb;
      border-radius: 8px;
      font-size: 1rem;
      transition: border-color .2s ease, box-shadow .2s ease;
    }

    .form-group input[type="text"]:focus {
      outline: none;
      border-color: #247BA0;
      box-shadow: 0 0 0 3px rgba(36, 123, 160, 0.1);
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

      .form-row {
        grid-template-columns: 1fr;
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
export class AddressComponent implements OnInit {
  formData = {
    address: '',
    zipCode: '',
    city: '',
    livingSituation: undefined as 'own-apartment' | 'own-apartment-parents-house' | undefined
  };

  constructor(
    private router: Router,
    private formState: FormStateService
  ) {}

  ngOnInit(): void {
    const savedData = this.formState.getFormData();
    this.formData = {
      address: savedData.address || '',
      zipCode: savedData.zipCode || '',
      city: savedData.city || '',
      livingSituation: savedData.livingSituation
    };
  }

  isValid(): boolean {
    const zipCodeValid = /^[0-9]{5}$/.test(this.formData.zipCode);
    return !!(
      this.formData.address &&
      zipCodeValid &&
      this.formData.city &&
      this.formData.livingSituation
    );
  }

  onSubmit(): void {
    if (this.isValid()) {
      this.formState.updateFormData(this.formData);
      this.formState.markStepCompleted(3);
      this.router.navigate(['/form/bank']);
    }
  }

  goBack(): void {
    this.router.navigate(['/form/personal']);
  }
}

