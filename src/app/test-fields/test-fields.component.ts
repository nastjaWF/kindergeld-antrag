import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PdfFieldsService } from '../services/pdf-fields.service';
import { PdfFieldsAltService } from '../services/pdf-fields-alt.service';
import { PdfInspectorService } from '../services/pdf-inspector.service';

@Component({
  selector: 'app-test-fields',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="test-container">
      <h2>PDF Inspektor</h2>
      
      <div class="upload-section">
        <h3>PDF analysieren</h3>
        <p>Wähle das PDF aus, um es zu analysieren:</p>
        <p class="hint">📁 <code>kindergeld-antrag/src/pdf/antraganteiligeskindergeld_ba031880.pdf</code></p>
        <input 
          type="file" 
          accept="application/pdf"
          (change)="onFileSelected($event)"
          class="file-input">
      </div>
      
      <div class="info-box" *ngIf="pdfInfo">
        <h3>PDF Information</h3>
        <div class="info-grid">
          <div class="info-item">
            <strong>Dateiname:</strong>
            <span>{{ pdfInfo.filename }}</span>
          </div>
          <div class="info-item">
            <strong>Dateigröße:</strong>
            <span>{{ formatBytes(pdfInfo.fileSize) }}</span>
          </div>
          <div class="info-item">
            <strong>Seiten:</strong>
            <span>{{ pdfInfo.pageCount }}</span>
          </div>
          <div class="info-item">
            <strong>Hat Formularfelder:</strong>
            <span [class.yes]="pdfInfo.hasForm" [class.no]="!pdfInfo.hasForm">
              {{ pdfInfo.hasForm ? '✓ Ja' : '✗ Nein' }}
            </span>
          </div>
          <div class="info-item" *ngIf="pdfInfo.hasForm">
            <strong>Anzahl Felder:</strong>
            <span>{{ pdfInfo.fieldCount }}</span>
          </div>
        </div>
        
        <div class="recommendation" [class.warning]="!pdfInfo.hasForm">
          <strong>{{ pdfInfo.error ? '⚠️ Hinweis:' : 'Empfehlung:' }}</strong>
          <p>{{ pdfInfo.error || pdfInfo.recommendation }}</p>
          <p *ngIf="pdfInfo.recommendation && pdfInfo.error" style="margin-top: 0.5rem;">{{ pdfInfo.recommendation }}</p>
        </div>
      </div>
      
      <div class="actions" *ngIf="fieldsJson">
        <button class="btn-secondary" (click)="downloadJson()">JSON herunterladen</button>
      </div>

      <div class="status" *ngIf="loading">
        <p>Lade PDF und analysiere Felder...</p>
        <div class="spinner"></div>
      </div>

      <div class="error" *ngIf="error">
        <p class="error-message">{{ error }}</p>
      </div>

      <div class="results" *ngIf="fields">
        <h3>Gefundene Felder: {{ totalFields }}</h3>
        
        <div class="field-list">
          <div class="field-item" *ngFor="let field of fieldList; let i = index">
            <div class="field-number">{{ i + 1 }}</div>
            <div class="field-info">
              <strong>{{ field.name }}</strong>
              <span class="field-type">{{ field.type }}</span>
              <div class="field-details" *ngIf="field.maxLength || field.options">
                <span *ngIf="field.maxLength">Max: {{ field.maxLength }}</span>
                <span *ngIf="field.options && field.options.length > 0">
                  Optionen: {{ field.options.join(', ') }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .test-container {
      background: white;
      border-radius: 14px;
      padding: 2rem;
      box-shadow: 0 10px 24px rgba(0,0,0,.08);
      max-width: 1000px;
      margin: 0 auto;
    }

    h2 {
      color: #247BA0;
      margin-bottom: 1.5rem;
      font-size: 2rem;
    }

    h3 {
      color: #2E5946;
      margin-bottom: 1rem;
      font-size: 1.3rem;
    }

    .upload-section {
      background: #f9fafb;
      border: 2px dashed #e5e7eb;
      border-radius: 12px;
      padding: 2rem;
      text-align: center;
      margin-bottom: 1.5rem;
    }

    .upload-section h3 {
      margin-top: 0;
    }

    .upload-section p {
      color: #6b7280;
      margin-bottom: 1rem;
    }

    .upload-section .hint {
      font-size: 0.9rem;
      background: white;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      border: 1px solid #e5e7eb;
      display: inline-block;
      margin-bottom: 1rem;
    }

    .upload-section .hint code {
      color: #2E5946;
      font-weight: 600;
    }

    .file-input {
      padding: 0.75rem;
      border: 2px solid #e5e7eb;
      border-radius: 8px;
      background: white;
      cursor: pointer;
    }

    .file-input:hover {
      border-color: #247BA0;
    }

    .divider {
      text-align: center;
      margin: 1.5rem 0;
      color: #9ca3af;
      font-weight: 600;
      position: relative;
    }

    .divider::before,
    .divider::after {
      content: '';
      position: absolute;
      top: 50%;
      width: 40%;
      height: 1px;
      background: #e5e7eb;
    }

    .divider::before {
      left: 0;
    }

    .divider::after {
      right: 0;
    }

    .actions {
      display: flex;
      gap: 1rem;
      margin-bottom: 2rem;
      flex-wrap: wrap;
    }

    .info-box {
      background: white;
      border: 2px solid #e5e7eb;
      border-radius: 12px;
      padding: 1.5rem;
      margin: 2rem 0;
    }

    .info-box h3 {
      margin-top: 0;
      margin-bottom: 1rem;
      color: #247BA0;
    }

    .info-grid {
      display: grid;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .info-item {
      display: flex;
      justify-content: space-between;
      padding: 0.75rem;
      background: #f9fafb;
      border-radius: 6px;
    }

    .info-item strong {
      color: #2E5946;
    }

    .info-item .yes {
      color: #2E5946;
      font-weight: 700;
    }

    .info-item .no {
      color: #dc2626;
      font-weight: 700;
    }

    .recommendation {
      background: #ecfdf5;
      border-left: 4px solid #2E5946;
      padding: 1rem;
      border-radius: 6px;
    }

    .recommendation.warning {
      background: #fef3c7;
      border-left-color: #f59e0b;
    }

    .recommendation strong {
      color: #2E5946;
      display: block;
      margin-bottom: 0.5rem;
    }

    .recommendation.warning strong {
      color: #f59e0b;
    }

    .recommendation p {
      margin: 0;
      color: #1f2937;
    }

    .status {
      text-align: center;
      padding: 2rem;
    }

    .spinner {
      border: 4px solid #f3f4f6;
      border-top: 4px solid #F28C28;
      border-radius: 50%;
      width: 40px;
      height: 40px;
      animation: spin 1s linear infinite;
      margin: 1rem auto;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .error {
      background: #fee2e2;
      border: 2px solid #dc2626;
      border-radius: 8px;
      padding: 1rem;
      margin-bottom: 1rem;
    }

    .error-message {
      color: #dc2626;
      font-weight: 600;
      margin: 0;
    }

    .results {
      margin-top: 2rem;
    }

    .field-list {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      max-height: 600px;
      overflow-y: auto;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      padding: 1rem;
    }

    .field-item {
      display: flex;
      gap: 1rem;
      padding: 0.75rem;
      background: #f9fafb;
      border-radius: 6px;
      border-left: 4px solid #FFD447;
    }

    .field-number {
      display: flex;
      align-items: center;
      justify-content: center;
      min-width: 32px;
      height: 32px;
      background: #F28C28;
      color: white;
      border-radius: 50%;
      font-weight: 700;
      font-size: 0.9rem;
    }

    .field-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .field-info strong {
      color: #2E5946;
      font-size: 1rem;
    }

    .field-type {
      color: #6b7280;
      font-size: 0.85rem;
      font-style: italic;
    }

    .field-details {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      margin-top: 0.25rem;
      font-size: 0.85rem;
      color: #4b5563;
    }

    @media (max-width: 768px) {
      .test-container {
        padding: 1.5rem;
      }

      .field-list {
        max-height: 400px;
      }
    }
  `]
})
export class TestFieldsComponent implements OnInit {
  loading = false;
  error: string | null = null;
  fields: any = null;
  totalFields = 0;
  fieldList: any[] = [];
  fieldsJson: string | null = null;
  pdfInfo: any = null;

  constructor(
    private pdfFieldsService: PdfFieldsService,
    private pdfFieldsAltService: PdfFieldsAltService,
    private pdfInspectorService: PdfInspectorService
  ) {}

  ngOnInit(): void {
    // Optional: Automatisch beim Laden die Felder anzeigen
    // this.loadFields();
  }

  async onFileSelected(event: any): Promise<void> {
    const file: File = event.target.files[0];
    if (!file) return;

    this.loading = true;
    this.error = null;
    this.fields = null;
    this.pdfInfo = null;

    try {
      // Inspiziere das PDF
      this.pdfInfo = await this.pdfInspectorService.inspectPdf(file);
      console.log('PDF Info:', this.pdfInfo);
      
      // Wenn Formularfelder vorhanden sind, lade sie
      if (this.pdfInfo.hasForm) {
        const result = await this.pdfFieldsAltService.loadPdfFieldsFromFile(file);
        this.fields = result.fields;
        this.totalFields = result.totalFields;
        this.fieldList = Object.values(result.fields);
        this.fieldsJson = JSON.stringify(result, null, 2);
        
        // Auch in Konsole ausgeben
        this.pdfFieldsAltService.logFields(result);
      }
      
    } catch (err: any) {
      this.error = 'Fehler beim Analysieren des PDFs: ' + (err.message || 'Unbekannter Fehler');
      console.error('Error analyzing PDF:', err);
    } finally {
      this.loading = false;
    }
  }
  
  formatBytes(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  }

  downloadJson(): void {
    if (!this.fieldsJson) return;

    const blob = new Blob([this.fieldsJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'pdf-felder.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
}

