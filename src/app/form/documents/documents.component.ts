import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StepperComponent } from '../../components/stepper/stepper.component';
import { FormStateService } from '../../services/form-state.service';

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [CommonModule, FormsModule, StepperComponent],
  template: `
    <app-stepper [currentStep]="8"></app-stepper>
    
    <div class="form-container">
      <h2>Nachweise</h2>
      <p class="intro">Was machst du mit den erforderlichen Nachweisen?</p>
      
      <div class="info-box">
        <h3>📄 Welche Nachweise werden benötigt?</h3>
        <ul>
          <li>Nachweis über deine aktuelle Situation (z.B. Schulbescheinigung, Ausbildungsvertrag)</li>
          <li>Kopie deines Personalausweises</li>
          <li>Nachweis über deine Wohnsituation (z.B. Mietvertrag)</li>
        </ul>
      </div>

      <form (ngSubmit)="onSubmit()">
        <div class="documents-options">
          <label 
            *ngFor="let option of documentOptions" 
            class="document-card"
            [class.selected]="formData.documentsStatus === option.value">
            <input 
              type="radio" 
              name="documentsStatus" 
              [value]="option.value"
              [(ngModel)]="formData.documentsStatus">
            <div class="card-content">
              <div class="icon">{{ option.icon }}</div>
              <div class="title">{{ option.label }}</div>
              <div class="description">{{ option.description }}</div>
            </div>
          </label>
        </div>

        <div class="actions">
          <button type="button" class="btn-secondary" (click)="goBack()">Zurück</button>
          <button type="submit" class="btn-primary" [disabled]="!isValid()">Zur Übersicht</button>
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
      margin-bottom: 1.5rem;
      font-size: 1.05rem;
    }

    .info-box {
      background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%);
      border-left: 4px solid #2E5946;
      border-radius: 12px;
      padding: 1.5rem;
      margin-bottom: 2rem;
    }

    .info-box h3 {
      color: #2E5946;
      font-size: 1.1rem;
      margin-top: 0;
      margin-bottom: 1rem;
    }

    .info-box ul {
      margin: 0;
      padding-left: 1.5rem;
      color: #1f2937;
    }

    .info-box li {
      margin-bottom: 0.5rem;
      line-height: 1.5;
    }

    .documents-options {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .document-card {
      cursor: pointer;
      position: relative;
    }

    .document-card input[type="radio"] {
      position: absolute;
      opacity: 0;
      pointer-events: none;
    }

    .card-content {
      background: #f9fafb;
      border: 2px solid #e5e7eb;
      border-radius: 12px;
      padding: 1.5rem;
      text-align: center;
      transition: all .2s ease;
      height: 100%;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .document-card:hover .card-content {
      background: #fffbf0;
      border-color: #FFD447;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,.08);
    }

    .document-card.selected .card-content {
      background: #fffbf0;
      border-color: #F28C28;
      box-shadow: 0 4px 12px rgba(242, 140, 40, 0.2);
    }

    .icon {
      font-size: 2.5rem;
      line-height: 1;
    }

    .title {
      color: #2E5946;
      font-weight: 700;
      font-size: 1.05rem;
    }

    .description {
      color: #6b7280;
      font-size: 0.875rem;
      line-height: 1.4;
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

      .documents-options {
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
export class DocumentsComponent implements OnInit {
  formData = {
    documentsStatus: undefined as 'attached' | 'already-submitted' | 'will-submit' | undefined
  };

  documentOptions = [
    {
      value: 'attached',
      icon: '📎',
      label: 'Füge ich bei',
      description: 'Ich drucke den Antrag aus und lege die Nachweise bei'
    },
    {
      value: 'already-submitted',
      icon: '✓',
      label: 'Liegen bereits vor',
      description: 'Die Familienkasse hat diese Nachweise schon'
    },
    {
      value: 'will-submit',
      icon: '📮',
      label: 'Reiche ich nach',
      description: 'Ich schicke die Nachweise später nach'
    }
  ];

  constructor(
    private router: Router,
    private formState: FormStateService
  ) {}

  ngOnInit(): void {
    const savedData = this.formState.getFormData();
    this.formData = {
      documentsStatus: savedData.documentsStatus
    };
  }

  isValid(): boolean {
    return !!(this.formData.documentsStatus);
  }

  onSubmit(): void {
    if (this.isValid()) {
      this.formState.updateFormData(this.formData);
      this.formState.markStepCompleted(8);
      this.router.navigate(['/review']);
    }
  }

  goBack(): void {
    this.router.navigate(['/form/support']);
  }
}

