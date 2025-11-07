import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { FormData } from '../models/pdf-field-mapping';

@Injectable({
  providedIn: 'root'
})
export class FormStateService {
  private readonly STORAGE_KEY = 'kindergeld-form-data';
  
  private formDataSubject: BehaviorSubject<Partial<FormData>>;
  public formData$: Observable<Partial<FormData>>;
  
  private completedStepsSubject: BehaviorSubject<Set<number>>;
  public completedSteps$: Observable<Set<number>>;
  
  constructor() {
    // Lade gespeicherte Daten beim Start
    const savedData = this.loadFromStorage();
    this.formDataSubject = new BehaviorSubject<Partial<FormData>>(savedData);
    this.formData$ = this.formDataSubject.asObservable();
    
    const savedSteps = this.loadCompletedSteps();
    this.completedStepsSubject = new BehaviorSubject<Set<number>>(savedSteps);
    this.completedSteps$ = this.completedStepsSubject.asObservable();
  }
  
  /**
   * Gibt die aktuellen Formulardaten zurück
   */
  getFormData(): Partial<FormData> {
    return this.formDataSubject.value;
  }
  
  /**
   * Aktualisiert Formulardaten (partial update)
   */
  updateFormData(data: Partial<FormData>): void {
    const current = this.formDataSubject.value;
    const updated = { ...current, ...data };
    this.formDataSubject.next(updated);
    this.saveToStorage(updated);
  }
  
  /**
   * Setzt alle Formulardaten zurück
   */
  resetFormData(): void {
    this.formDataSubject.next({});
    localStorage.removeItem(this.STORAGE_KEY);
    this.resetCompletedSteps();
  }
  
  /**
   * Markiert einen Schritt als abgeschlossen
   */
  markStepCompleted(stepNumber: number): void {
    const steps = this.completedStepsSubject.value;
    steps.add(stepNumber);
    this.completedStepsSubject.next(steps);
    this.saveCompletedSteps(steps);
  }
  
  /**
   * Gibt zurück, ob ein Schritt abgeschlossen ist
   */
  isStepCompleted(stepNumber: number): boolean {
    return this.completedStepsSubject.value.has(stepNumber);
  }
  
  /**
   * Gibt alle abgeschlossenen Schritte zurück
   */
  getCompletedSteps(): Set<number> {
    return this.completedStepsSubject.value;
  }
  
  /**
   * Setzt abgeschlossene Schritte zurück
   */
  resetCompletedSteps(): void {
    this.completedStepsSubject.next(new Set());
    localStorage.removeItem(this.STORAGE_KEY + '-steps');
  }
  
  /**
   * Speichert Daten in localStorage
   */
  private saveToStorage(data: Partial<FormData>): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Fehler beim Speichern der Formulardaten:', error);
    }
  }
  
  /**
   * Lädt Daten aus localStorage
   */
  private loadFromStorage(): Partial<FormData> {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch (error) {
      console.error('Fehler beim Laden der Formulardaten:', error);
      return {};
    }
  }
  
  /**
   * Speichert abgeschlossene Schritte
   */
  private saveCompletedSteps(steps: Set<number>): void {
    try {
      localStorage.setItem(this.STORAGE_KEY + '-steps', JSON.stringify(Array.from(steps)));
    } catch (error) {
      console.error('Fehler beim Speichern der Schritte:', error);
    }
  }
  
  /**
   * Lädt abgeschlossene Schritte
   */
  private loadCompletedSteps(): Set<number> {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY + '-steps');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch (error) {
      console.error('Fehler beim Laden der Schritte:', error);
      return new Set();
    }
  }
  
  /**
   * Validiert ob alle Pflichtfelder für einen bestimmten Schritt ausgefüllt sind
   */
  validateStep(stepNumber: number): boolean {
    const data = this.getFormData();
    
    switch (stepNumber) {
      case 1: // Anspruchscheck
        return true; // Wird separat validiert
        
      case 2: // Persönliche Daten
        return !!(data.firstName && data.lastName && data.birthDate);
        
      case 3: // Adresse
        return !!(data.address && data.zipCode && data.city && data.livingSituation);
        
      case 4: // Bankverbindung
        return !!(data.iban);
        
      case 5: // Situation
        return !!(data.situation);
        
      case 6: // Eltern
        return !!(data.childBenefitRecipient);
        
      case 7: // Unterhalt
        return data.fatherSupport !== undefined && data.motherSupport !== undefined;
        
      case 8: // Nachweise
        return !!(data.documentsStatus);
        
      default:
        return false;
    }
  }
}

