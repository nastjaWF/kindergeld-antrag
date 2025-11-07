import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StepperComponent } from '../../components/stepper/stepper.component';
import { FormStateService } from '../../services/form-state.service';

@Component({
  selector: 'app-situation',
  standalone: true,
  imports: [CommonModule, FormsModule, StepperComponent],
  template: `
    <app-stepper [currentStep]="5"></app-stepper>
    
    <div class="form-container">
      <h2>Deine aktuelle Situation</h2>
      <p class="intro">Was machst du gerade? Wähle die passende Option aus.</p>
      
      <form (ngSubmit)="onSubmit()">
        <div class="situation-grid">
          <label 
            *ngFor="let option of situations" 
            class="situation-card"
            [class.selected]="formData.situation === option.value">
            <input 
              type="radio" 
              name="situation" 
              [value]="option.value"
              [(ngModel)]="formData.situation">
            <div class="card-content">
              <div class="icon">{{ option.icon }}</div>
              <div class="title">{{ option.label }}</div>
              <div class="description">{{ option.description }}</div>
            </div>
          </label>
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

    .situation-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .situation-card {
      cursor: pointer;
      position: relative;
    }

    .situation-card input[type="radio"] {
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

    .situation-card:hover .card-content {
      background: #fffbf0;
      border-color: #FFD447;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,.08);
    }

    .situation-card.selected .card-content {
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

      .situation-grid {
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
export class SituationComponent implements OnInit {
  formData = {
    situation: undefined as 'school' | 'apprenticeship' | 'university' | 'job-search' | 'training-search' | 'volunteer' | 'transition' | 'disability' | undefined
  };

  situations = [
    {
      value: 'school',
      icon: '📚',
      label: 'Schulausbildung',
      description: 'Ich besuche eine allgemeinbildende Schule'
    },
    {
      value: 'apprenticeship',
      icon: '🔧',
      label: 'Berufsausbildung',
      description: 'Ich mache eine Ausbildung'
    },
    {
      value: 'university',
      icon: '🎓',
      label: 'Studium',
      description: 'Ich studiere an einer Hochschule'
    },
    {
      value: 'training-search',
      icon: '🔍',
      label: 'Ausbildungssuche',
      description: 'Ich suche einen Ausbildungsplatz'
    },
    {
      value: 'volunteer',
      icon: '🤝',
      label: 'Freiwilligendienst',
      description: 'FSJ, BFD oder ähnliches'
    },
    {
      value: 'job-search',
      icon: '💼',
      label: 'Arbeitssuche',
      description: 'Ich suche nach einer Arbeit'
    },
    {
      value: 'transition',
      icon: '⏳',
      label: 'Übergangszeit',
      description: 'Zwischen zwei Ausbildungen (maximal 4 Monate)'
    },
    {
      value: 'disability',
      icon: '♿',
      label: 'Behinderung',
      description: 'Kann wegen Behinderung keine Ausbildung machen'
    }
  ];

  constructor(
    private router: Router,
    private formState: FormStateService
  ) {}

  ngOnInit(): void {
    const savedData = this.formState.getFormData();
    this.formData = {
      situation: savedData.situation
    };
  }

  isValid(): boolean {
    return !!(this.formData.situation);
  }

  onSubmit(): void {
    if (this.isValid()) {
      this.formState.updateFormData(this.formData);
      this.formState.markStepCompleted(5);
      this.router.navigate(['/form/parents']);
    }
  }

  goBack(): void {
    this.router.navigate(['/form/bank']);
  }
}

