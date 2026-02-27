import { Component } from '@angular/core';

@Component({
  selector: 'app-manager',
  standalone: true,
  template: `
    <div class="page">
      <div class="card">
        <div class="badge">Manager</div>
        <h1>Manager Panel</h1>
        <p>This page is accessible to <strong>Managers</strong> and <strong>Admins</strong>.</p>

        <div class="content-grid">
          <div class="metric-card">
            <span class="metric-value">142</span>
            <span class="metric-label">Team Members</span>
          </div>
          <div class="metric-card">
            <span class="metric-value">37</span>
            <span class="metric-label">Active Projects</span>
          </div>
          <div class="metric-card">
            <span class="metric-value">98%</span>
            <span class="metric-label">Uptime</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page { padding: 2rem; max-width: 700px; margin: 0 auto; }
    .card { background: white; border-radius: 12px; padding: 2rem; box-shadow: 0 2px 12px rgba(0,0,0,0.08); }
    .badge {
      display: inline-block; background: #feebc8; color: #c05621;
      padding: 0.2rem 0.75rem; border-radius: 999px; font-size: 0.75rem;
      font-weight: 700; text-transform: uppercase; margin-bottom: 0.75rem;
    }
    h1 { margin: 0 0 0.5rem; color: #1a1a2e; }
    p { color: #555; margin-bottom: 2rem; }
    .content-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
    .metric-card {
      background: #fffaf0; border: 1px solid #fbd38d; border-radius: 8px;
      padding: 1.25rem; display: flex; flex-direction: column; align-items: center; gap: 0.25rem;
    }
    .metric-value { font-size: 2rem; font-weight: 700; color: #c05621; }
    .metric-label { font-size: 0.8rem; color: #888; text-transform: uppercase; }
  `],
})
export class ManagerComponent {}
