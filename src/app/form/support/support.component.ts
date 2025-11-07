import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StepperComponent } from '../../components/stepper/stepper.component';
import { FormStateService } from '../../services/form-state.service';

@Component({
  selector: 'app-support',
  standalone: true,
  imports: [CommonModule, FormsModule, StepperComponent],
  template: `
    <app-stepper [currentStep]="7"></app-stepper>
    
    <div class="form-container">
      <h2>Unterhalt</h2>
      <p class="intro">Bekommst du Unterhalt von deinen Eltern?</p>
      
      <form (ngSubmit)="onSubmit()">
        <div class="support-section">
          <h3>Unterhalt vom Vater</h3>
          <div class="form-group">
            <label>Bekommst du Unterhalt vom Vater? *</label>
            <div class="radio-group">
              <label class="radio-label">
                <input 
                  type="radio" 
                  name="fatherSupport" 
                  [value]="false"
                  [(ngModel)]="formData.fatherSupport">
                <span>Nein</span>
              </label>
              <label class="radio-label">
                <input 
                  type="radio" 
                  name="fatherSupport" 
                  [value]="true"
                  [(ngModel)]="formData.fatherSupport">
                <span>Ja</span>
              </label>
            </div>
          </div>

          <div class="form-group" *ngIf="formData.fatherSupport">
            <label for="fatherSupportAmount">Betrag in Euro pro Monat</label>
            <input 
              type="number" 
              id="fatherSupportAmount" 
              [(ngModel)]="formData.fatherSupportAmount" 
              name="fatherSupportAmount"
              min="0"
              step="1"
              placeholder="z.B. 250">
          </div>
        </div>

        <div class="support-section">
          <h3>Unterhalt von der Mutter</h3>
          <div class="form-group">
            <label>Bekommst du Unterhalt von der Mutter? *</label>
            <div class="radio-group">
              <label class="radio-label">
                <input 
                  type="radio" 
                  name="motherSupport" 
                  [value]="false"
                  [(ngModel)]="formData.motherSupport">
                <span>Nein</span>
              </label>
              <label class="radio-label">
                <input 
                  type="radio" 
                  name="motherSupport" 
                  [value]="true"
                  [(ngModel)]="formData.motherSupport">
                <span>Ja</span>
              </label>
            </div>
          </div>

          <div class="form-group" *ngIf="formData.motherSupport">
            <label for="motherSupportAmount">Betrag in Euro pro Monat</label>
            <input 
              type="number" 
              id="motherSupportAmount" 
              [(ngModel)]="formData.motherSupportAmount" 
              name="motherSupportAmount"
              min="0"
              step="1"
              placeholder="z.B. 250">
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

    .support-section {
      margin-bottom: 2rem;
      padding: 1.5rem;
      background: #f9fafb;
      border-radius: 12px;
      border-left: 6px solid #FFD447;
    }

    .support-section h3 {
      color: #2E5946;
      font-size: 1.2rem;
      margin-top: 0;
      margin-bottom: 1rem;
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    .form-group:last-child {
      margin-bottom: 0;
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

    .radio-group {
      display: flex;
      gap: 0.75rem;
    }

    .radio-label {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      cursor: pointer;
      padding: 0.75rem 1.5rem;
      border-radius: 8px;
      background: white;
      border: 2px solid #e5e7eb;
      transition: all .15s ease;
      flex: 1;
      justify-content: center;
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

      .support-section {
        padding: 1rem;
      }

      .radio-group {
        flex-direction: column;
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
export class SupportComponent implements OnInit {
  formData = {
    fatherSupport: undefined as boolean | undefined,
    fatherSupportAmount: undefined as number | undefined,
    motherSupport: undefined as boolean | undefined,
    motherSupportAmount: undefined as number | undefined
  };

  constructor(
    private router: Router,
    private formState: FormStateService
  ) {}

  ngOnInit(): void {
    const savedData = this.formState.getFormData();
    this.formData = {
      fatherSupport: savedData.fatherSupport,
      fatherSupportAmount: savedData.fatherSupportAmount,
      motherSupport: savedData.motherSupport,
      motherSupportAmount: savedData.motherSupportAmount
    };
  }

  isValid(): boolean {
    return this.formData.fatherSupport !== undefined && 
           this.formData.motherSupport !== undefined;
  }

  onSubmit(): void {
    if (this.isValid()) {
      this.formState.updateFormData(this.formData);
      this.formState.markStepCompleted(7);
      this.router.navigate(['/form/documents']);
    }
  }

  goBack(): void {
    this.router.navigate(['/form/parents']);
  }
}

