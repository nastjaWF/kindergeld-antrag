import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Step {
  number: number;
  label: string;
  route: string;
  completed: boolean;
}

@Component({
  selector: 'app-stepper',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="stepper">
      <div class="stepper-container">
        <div 
          *ngFor="let step of steps; let i = index"
          class="step-item"
          [class.active]="step.number === currentStep"
          [class.completed]="step.completed">
          
          <div class="step-indicator">
            <div class="step-circle">
              <span *ngIf="!step.completed">{{ step.number }}</span>
              <span *ngIf="step.completed" class="checkmark">✓</span>
            </div>
            <div class="step-label">{{ step.label }}</div>
          </div>
          
          <div class="step-line" *ngIf="i < steps.length - 1"></div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .stepper {
      background: white;
      padding: 1.5rem 1rem;
      border-radius: 14px;
      box-shadow: 0 4px 12px rgba(0,0,0,.08);
      margin-bottom: 2rem;
    }

    .stepper-container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      max-width: 100%;
      overflow-x: auto;
      padding: 0.5rem 0;
    }

    .step-item {
      display: flex;
      align-items: center;
      flex: 1;
      min-width: 80px;
    }

    .step-indicator {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
    }

    .step-circle {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #e5e7eb;
      color: #6b7280;
      font-weight: 700;
      font-size: 1.1rem;
      transition: all 0.3s ease;
    }

    .step-item.active .step-circle {
      background: #F28C28;
      color: white;
      box-shadow: 0 4px 12px rgba(242, 140, 40, 0.3);
      transform: scale(1.1);
    }

    .step-item.completed .step-circle {
      background: #2E5946;
      color: white;
    }

    .checkmark {
      font-size: 1.3rem;
      line-height: 1;
    }

    .step-label {
      font-size: 0.75rem;
      text-align: center;
      color: #6b7280;
      font-weight: 500;
      max-width: 80px;
      line-height: 1.2;
    }

    .step-item.active .step-label {
      color: #F28C28;
      font-weight: 700;
    }

    .step-item.completed .step-label {
      color: #2E5946;
    }

    .step-line {
      flex: 1;
      height: 2px;
      background: #e5e7eb;
      margin: 0 0.5rem;
      min-width: 20px;
      margin-top: -2rem;
    }

    .step-item.completed .step-line {
      background: #2E5946;
    }

    @media (max-width: 768px) {
      .stepper {
        padding: 1rem 0.5rem;
      }

      .stepper-container {
        overflow-x: scroll;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: none;
      }

      .stepper-container::-webkit-scrollbar {
        display: none;
      }

      .step-label {
        font-size: 0.65rem;
        max-width: 60px;
      }

      .step-circle {
        width: 32px;
        height: 32px;
        font-size: 0.9rem;
      }

      .step-item {
        min-width: 60px;
      }
    }
  `]
})
export class StepperComponent {
  @Input() currentStep: number = 1;
  @Input() steps: Step[] = [
    { number: 1, label: 'Anspruch', route: '/check', completed: false },
    { number: 2, label: 'Persönlich', route: '/form/personal', completed: false },
    { number: 3, label: 'Adresse', route: '/form/address', completed: false },
    { number: 4, label: 'Bank', route: '/form/bank', completed: false },
    { number: 5, label: 'Situation', route: '/form/situation', completed: false },
    { number: 6, label: 'Eltern', route: '/form/parents', completed: false },
    { number: 7, label: 'Unterhalt', route: '/form/support', completed: false },
    { number: 8, label: 'Nachweise', route: '/form/documents', completed: false },
    { number: 9, label: 'Übersicht', route: '/review', completed: false }
  ];
}

