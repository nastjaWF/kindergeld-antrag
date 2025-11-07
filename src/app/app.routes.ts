import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/check',
    pathMatch: 'full'
  },
  {
    path: 'check',
    loadComponent: () => import('./check/check.component').then(m => m.CheckComponent)
  },
  {
    path: 'form/personal',
    loadComponent: () => import('./form/personal/personal.component').then(m => m.PersonalComponent)
  },
  {
    path: 'form/address',
    loadComponent: () => import('./form/address/address.component').then(m => m.AddressComponent)
  },
  {
    path: 'form/bank',
    loadComponent: () => import('./form/bank/bank.component').then(m => m.BankComponent)
  },
  {
    path: 'form/situation',
    loadComponent: () => import('./form/situation/situation.component').then(m => m.SituationComponent)
  },
  {
    path: 'form/parents',
    loadComponent: () => import('./form/parents/parents.component').then(m => m.ParentsComponent)
  },
  {
    path: 'form/support',
    loadComponent: () => import('./form/support/support.component').then(m => m.SupportComponent)
  },
  {
    path: 'form/documents',
    loadComponent: () => import('./form/documents/documents.component').then(m => m.DocumentsComponent)
  },
  {
    path: 'review',
    loadComponent: () => import('./review/review.component').then(m => m.ReviewComponent)
  },
  {
    path: 'download',
    loadComponent: () => import('./download/download.component').then(m => m.DownloadComponent)
  },
  {
    path: 'test-fields',
    loadComponent: () => import('./test-fields/test-fields.component').then(m => m.TestFieldsComponent)
  }
];

