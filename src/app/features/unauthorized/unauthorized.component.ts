import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-unauthorized',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="page">
      <div class="card">
        <div class="code">403</div>
        <h1>Access Denied</h1>
        <p>You don't have permission to access this page.</p>
        <a routerLink="/dashboard" class="btn">Go to Dashboard</a>
      </div>
    </div>
  `,
  styles: [`
    .page {
      min-height: 80vh; display: flex; align-items: center;
      justify-content: center; padding: 2rem;
    }
    .card {
      text-align: center; background: white; border-radius: 12px;
      padding: 3rem; box-shadow: 0 2px 12px rgba(0,0,0,0.08); max-width: 400px;
    }
    .code { font-size: 5rem; font-weight: 800; color: #e53e3e; line-height: 1; margin-bottom: 0.5rem; }
    h1 { margin: 0 0 0.5rem; color: #1a1a2e; }
    p { color: #666; margin-bottom: 2rem; }
    .btn {
      display: inline-block; background: #667eea; color: white;
      padding: 0.75rem 1.5rem; border-radius: 8px; text-decoration: none;
      font-weight: 500; transition: background 0.15s;
    }
    .btn:hover { background: #5a67d8; }
  `],
})
export class UnauthorizedComponent {}
