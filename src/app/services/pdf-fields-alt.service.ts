import { Injectable } from '@angular/core';
import { PDFDocument } from 'pdf-lib';

@Injectable({
  providedIn: 'root'
})
export class PdfFieldsAltService {
  
  /**
   * Alternative Methode: Lädt PDF aus File Input
   */
  async loadPdfFieldsFromFile(file: File): Promise<any> {
    try {
      // Lade das PDF aus der Datei
      const arrayBuffer = await file.arrayBuffer();
      
      console.log('PDF aus Datei geladen, Größe:', arrayBuffer.byteLength, 'Bytes');
      
      // Parse das PDF
      const pdfDoc = await PDFDocument.load(arrayBuffer, {
        updateMetadata: false,
        ignoreEncryption: true
      });
      
      console.log('PDF erfolgreich geparst');
      
      // Hole das Formular
      const form = pdfDoc.getForm();
      
      // Hole alle Felder
      const fields = form.getFields();
      
      console.log('Anzahl Felder gefunden:', fields.length);
      
      // Erstelle eine Map mit allen Feldnamen und Typen
      const fieldMap: any = {};
      
      fields.forEach(field => {
        const name = field.getName();
        const type = field.constructor.name;
        
        fieldMap[name] = {
          name: name,
          type: type,
          fullyQualifiedName: field.getName()
        };
        
        // Versuche zusätzliche Infos zu bekommen
        try {
          if (type === 'PDFTextField') {
            const textField = field as any;
            fieldMap[name].maxLength = textField.getMaxLength?.() || null;
          } else if (type === 'PDFCheckBox') {
            const checkBox = field as any;
            fieldMap[name].isChecked = checkBox.isChecked?.() || false;
          } else if (type === 'PDFDropdown') {
            const dropdown = field as any;
            fieldMap[name].options = dropdown.getOptions?.() || [];
          }
        } catch (e) {
          // Ignoriere Fehler beim Auslesen zusätzlicher Infos
        }
      });
      
      return {
        totalFields: fields.length,
        fields: fieldMap,
        fieldNames: fields.map(f => f.getName())
      };
      
    } catch (error) {
      console.error('Error loading PDF fields from file:', error);
      throw error;
    }
  }
  
  /**
   * Gibt alle Feldnamen in der Konsole aus
   */
  logFields(result: any): void {
    console.log('=== PDF Formular-Felder ===');
    console.log(`Anzahl Felder: ${result.totalFields}`);
    console.log('\nFeldnamen:');
    
    Object.keys(result.fields).forEach((key, index) => {
      const field = result.fields[key];
      console.log(`${index + 1}. ${field.name} (${field.type})`);
      
      if (field.options && field.options.length > 0) {
        console.log(`   Optionen: ${field.options.join(', ')}`);
      }
      if (field.maxLength) {
        console.log(`   Max. Länge: ${field.maxLength}`);
      }
    });
    
    console.log('\n=== Alle Feldnamen als Array ===');
    console.log(result.fieldNames);
  }
}

