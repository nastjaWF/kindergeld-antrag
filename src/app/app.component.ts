import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="app-container">
      <header class="app-header">
        <h1>Kindergeld-Abzweigungsantrag</h1>
        <p class="subtitle">Schritt für Schritt zum Antrag</p>
      </header>
      <main class="app-main">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      padding: clamp(1.5rem, 3vw, 3rem) 1rem;
    }

    .app-header {
      background: #247BA0;
      color: white;
      padding: 2rem;
      text-align: center;
      border-radius: 14px;
      box-shadow: 0 10px 24px rgba(0,0,0,.08);
      max-width: min(800px, 92vw);
      width: 100%;
      margin: 0 auto 2rem;
    }

    .app-header h1 {
      font-size: clamp(1.75rem, 4vw, 2.5rem);
      margin-bottom: 0.5rem;
      font-weight: 700;
      color: white;
    }

    .subtitle {
      font-size: clamp(1rem, 2vw, 1.2rem);
      font-weight: 400;
      color: white;
      opacity: 0.95;
    }

    .app-main {
      flex: 1;
      max-width: min(800px, 92vw);
      width: 100%;
      margin: 0 auto;
    }

    @media (max-width: 768px) {
      .app-container {
        padding: 1rem;
      }
      
      .app-header {
        padding: 1.5rem 1rem;
        margin-bottom: 1.5rem;
      }
    }
  `]
})
export class AppComponent {
  title = 'kindergeld-antrag';
}

