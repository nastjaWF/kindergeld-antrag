import { Injectable } from '@angular/core';
import { PDFDocument } from 'pdf-lib';

@Injectable({
  providedIn: 'root'
})
export class PdfInspectorService {
  
  /**
   * Inspiziert ein PDF und gibt detaillierte Infos zurück
   */
  async inspectPdf(file: File): Promise<any> {
    try {
      const arrayBuffer = await file.arrayBuffer();
      
      let pdfDoc;
      let pageCount = 0;
      let fields: any[] = [];
      let pages: any[] = [];
      
      try {
        // Versuche mit verschiedenen Optionen zu laden
        pdfDoc = await PDFDocument.load(arrayBuffer, {
          updateMetadata: false,
          ignoreEncryption: true,
          throwOnInvalidObject: false
        });
        
        pageCount = pdfDoc.getPageCount();
        
        try {
          const form = pdfDoc.getForm();
          fields = form.getFields();
        } catch (formError) {
          console.warn('Konnte Formular nicht lesen:', formError);
          fields = [];
        }
        
        try {
          pages = pdfDoc.getPages().map((page, index) => ({
            pageNumber: index + 1,
            width: page.getWidth(),
            height: page.getHeight()
          }));
        } catch (pageError) {
          console.warn('Konnte Seiteninfos nicht lesen:', pageError);
        }
        
      } catch (loadError) {
        console.error('PDF konnte nicht geladen werden:', loadError);
        
        // Fallback: Basisinformationen
        return {
          filename: file.name,
          fileSize: file.size,
          pageCount: 0,
          hasForm: false,
          fieldCount: 0,
          pages: [],
          isFormPdf: false,
          error: 'PDF konnte nicht analysiert werden. Es ist möglicherweise beschädigt oder verwendet ein nicht unterstütztes Format.',
          recommendation: 'Wir erstellen ein neues PDF mit deinen Daten.'
        };
      }
      
      return {
        filename: file.name,
        fileSize: file.size,
        pageCount: pageCount,
        hasForm: fields.length > 0,
        fieldCount: fields.length,
        pages: pages,
        isFormPdf: fields.length > 0,
        recommendation: fields.length > 0 
          ? 'PDF hat Formularfelder - kann ausgefüllt werden'
          : 'PDF hat KEINE Formularfelder - wir erstellen ein neues PDF mit deinen Daten'
      };
      
    } catch (error) {
      console.error('Error inspecting PDF:', error);
      
      // Gebe Basis-Infos zurück statt zu crashen
      return {
        filename: file.name,
        fileSize: file.size,
        pageCount: 0,
        hasForm: false,
        fieldCount: 0,
        pages: [],
        isFormPdf: false,
        error: 'Fehler beim Analysieren: ' + (error as Error).message,
        recommendation: 'Wir erstellen ein neues PDF mit deinen Daten.'
      };
    }
  }
}

