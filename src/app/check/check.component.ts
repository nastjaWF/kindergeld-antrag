import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-check',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="check-container">
      <h2>Anspruchscheck</h2>
      <p class="intro">Lass uns gemeinsam prüfen, ob du Anspruch auf Kindergeld-Abzweigung hast.</p>
      
      <div class="question-card" *ngFor="let question of questions; let i = index">
        <h3>{{ question.text }}</h3>
        <div class="options">
          <label *ngFor="let option of question.options">
            <input 
              type="radio" 
              [name]="'question' + i" 
              [value]="option.value"
              [(ngModel)]="answers[i]"
              (change)="updateAnswer(i, option.value)">
            <span>{{ option.label }}</span>
          </label>
        </div>
      </div>

      <div class="result" *ngIf="hasResult">
        <div class="result-card" [class.eligible]="isEligible" [class.not-eligible]="!isEligible">
          <h3>{{ isEligible ? '✓ Anspruch besteht' : '✗ Kein Anspruch' }}</h3>
          <p>{{ resultMessage }}</p>
        </div>
      </div>

      <div class="actions">
        <button 
          class="btn-primary" 
          [disabled]="!canProceed"
          (click)="proceedToForm()">
          Weiter zum Antrag
        </button>
      </div>
    </div>
  `,
  styles: [`
    .check-container {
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
      font-size: 1.1rem;
      line-height: 1.6;
    }

    .question-card {
      margin-bottom: 2rem;
      padding: 1.5rem;
      background: #f9f9f9;
      border-radius: 12px;
      border-left: 6px solid #FFD447;
      box-shadow: 0 4px 12px rgba(0,0,0,.08);
      transition: transform .18s ease, box-shadow .18s ease;
    }

    .question-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(0,0,0,.12);
    }

    .question-card h3 {
      margin-bottom: 1rem;
      color: #2E5946;
      font-size: 1.15rem;
      font-weight: 700;
    }

    .options {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .options label {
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

    .options label:hover {
      background: #fffbf0;
      border-color: #FFD447;
      transform: translateX(4px);
    }

    .options input[type="radio"]:checked + span {
      font-weight: 700;
      color: #2E5946;
    }

    .options label:has(input[type="radio"]:checked) {
      background: #fffbf0;
      border-color: #F28C28;
      box-shadow: 0 2px 8px rgba(242, 140, 40, 0.15);
    }

    .result {
      margin: 2rem 0;
      animation: fadeIn .4s ease;
    }

    .result-card {
      padding: 2rem;
      border-radius: 12px;
      border: 3px solid;
      box-shadow: 0 8px 20px rgba(0,0,0,.1);
    }

    .result-card.eligible {
      background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%);
      border-color: #2E5946;
      color: #2E5946;
    }

    .result-card.not-eligible {
      background: linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%);
      border-color: #dc2626;
      color: #991b1b;
    }

    .result-card h3 {
      margin-bottom: 0.75rem;
      font-size: 1.5rem;
    }

    .actions {
      margin-top: 2rem;
      text-align: center;
    }

    @media (max-width: 768px) {
      .check-container {
        padding: 1.5rem;
      }

      h2 {
        font-size: 1.5rem;
      }
    }
  `]
})
export class CheckComponent {
  answers: (string | null)[] = [];
  
  questions = [
    {
      text: 'Wie alt bist du?',
      options: [
        { label: 'Unter 16 Jahre', value: 'under16' },
        { label: '16-25 Jahre', value: '16-25' },
        { label: 'Über 25 Jahre', value: 'over25' }
      ]
    },
    {
      text: 'Wohnst du noch bei deinen Eltern?',
      options: [
        { label: 'Ja', value: 'yes' },
        { label: 'Nein', value: 'no' }
      ]
    },
    {
      text: 'Bekommst du Unterhalt von deinen Eltern?',
      options: [
        { label: 'Ja', value: 'yes' },
        { label: 'Nein', value: 'no' }
      ]
    }
  ];

  get hasResult(): boolean {
    return this.answers.length === this.questions.length && 
           this.answers.every(a => a !== null);
  }

  get isEligible(): boolean {
    if (!this.hasResult) return false;
    
    const age = this.answers[0];
    const livesWithParents = this.answers[1];
    const receivesSupport = this.answers[2];
    
    return age === '16-25' && 
           livesWithParents === 'no' && 
           receivesSupport === 'no';
  }

  get resultMessage(): string {
    if (!this.hasResult) return '';
    
    if (this.isEligible) {
      return 'Du hast Anspruch auf Kindergeld-Abzweigung! Lass uns jetzt den Antrag ausfüllen.';
    } else {
      return 'Basierend auf deinen Angaben besteht möglicherweise kein Anspruch auf Kindergeld-Abzweigung. Bitte prüfe die Voraussetzungen oder wende dich an die Familienkasse.';
    }
  }

  get canProceed(): boolean {
    return this.isEligible;
  }

  updateAnswer(index: number, value: string): void {
    this.answers[index] = value;
    // Speichere in localStorage für später
    localStorage.setItem('eligibilityCheck', JSON.stringify({
      answers: this.answers,
      isEligible: this.isEligible
    }));
  }

  proceedToForm(): void {
    if (this.canProceed) {
      this.router.navigate(['/form/personal']);
    }
  }

  constructor(private router: Router) {
    // Lade gespeicherte Antworten
    const saved = localStorage.getItem('eligibilityCheck');
    if (saved) {
      const data = JSON.parse(saved);
      this.answers = data.answers || [];
    }
  }
}

