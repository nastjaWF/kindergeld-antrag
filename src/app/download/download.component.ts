import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PdfFillService } from '../services/pdf-fill.service';
import { FormStateService } from '../services/form-state.service';
import { FormData } from '../models/pdf-field-mapping';

@Component({
  selector: 'app-download',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="download-container">
      <h2>PDF erstellen</h2>
      
      <div class="status" *ngIf="!isGenerating && !error">
        <p>Klicke auf den Button, um deinen Antrag als PDF herunterzuladen.</p>
        <button class="btn-primary" (click)="generatePdf()">PDF herunterladen</button>
      </div>

      <div class="status generating" *ngIf="isGenerating">
        <p>PDF wird erstellt...</p>
        <div class="spinner"></div>
      </div>

      <div class="status error" *ngIf="error">
        <p class="error-message">{{ error }}</p>
        <button class="btn-secondary" (click)="goBack()">Zurück</button>
      </div>

      <div class="status success" *ngIf="success">
        <p class="success-message">✓ PDF erfolgreich erstellt!</p>
        <p class="info">Du kannst das PDF jetzt bei der Familienkasse einreichen.</p>
        <div class="actions">
          <button class="btn-secondary" (click)="startOver()">Neuen Antrag starten</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .download-container {
      background: white;
      border-radius: 14px;
      padding: 2rem;
      box-shadow: 0 10px 24px rgba(0,0,0,.08);
      text-align: center;
      animation: fadeIn .3s ease;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    h2 {
      color: #247BA0;
      margin-bottom: 1rem;
      font-size: 2rem;
    }

    .status {
      padding: 2rem;
    }

    .status p {
      margin-bottom: 1.5rem;
      color: #6b7280;
      font-size: 1.1rem;
      line-height: 1.6;
    }

    .spinner {
      border: 4px solid #f3f4f6;
      border-top: 4px solid #F28C28;
      border-radius: 50%;
      width: 50px;
      height: 50px;
      animation: spin 1s linear infinite;
      margin: 0 auto;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .error-message {
      color: #dc2626;
      font-weight: 700;
      font-size: 1.1rem;
    }

    .success-message {
      color: #2E5946;
      font-weight: 700;
      font-size: 1.5rem;
      margin-bottom: 1rem;
    }

    .status.success {
      background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%);
      border-radius: 12px;
      padding: 2rem;
      box-shadow: 0 8px 20px rgba(46, 89, 70, 0.1);
    }

    .status.error {
      background: linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%);
      border-radius: 12px;
      padding: 2rem;
      box-shadow: 0 8px 20px rgba(220, 38, 38, 0.1);
    }

    .info {
      color: #2E5946;
      font-size: 1rem;
      margin-top: 0.5rem;
      line-height: 1.6;
    }

    .actions {
      margin-top: 1.5rem;
    }

    @media (max-width: 768px) {
      .download-container {
        padding: 1.5rem;
      }

      h2 {
        font-size: 1.5rem;
      }

      .btn-primary,
      .btn-secondary {
        width: 100%;
      }
    }
  `]
})
export class DownloadComponent implements OnInit {
  isGenerating = false;
  error: string | null = null;
  success = false;

  constructor(
    private router: Router,
    private pdfFillService: PdfFillService,
    private formState: FormStateService
  ) {}

  ngOnInit(): void {
    // Prüfe ob Formulardaten vorhanden sind
    const formData = this.formState.getFormData();
    if (!formData.firstName) {
      this.router.navigate(['/check']);
    }
  }

  async generatePdf(): Promise<void> {
    this.isGenerating = true;
    this.error = null;
    this.success = false;

    try {
      const formData = this.formState.getFormData() as FormData;
      await this.pdfFillService.fillAndDownloadPdf(formData);
      this.success = true;
    } catch (err) {
      this.error = 'Fehler beim Erstellen des PDFs. Bitte versuche es erneut.';
      console.error('PDF generation error:', err);
    } finally {
      this.isGenerating = false;
    }
  }

  goBack(): void {
    this.router.navigate(['/review']);
  }

  startOver(): void {
    // Lösche alle gespeicherten Daten
    this.formState.resetFormData();
    localStorage.removeItem('eligibilityCheck');
    this.router.navigate(['/check']);
  }
}

