import { Component } from '@angular/core';

@Component({
  selector: 'app-admin',
  standalone: true,
  template: `
    <div class="page">
      <div class="card">
        <div class="badge">Admin Only</div>
        <h1>Admin Panel</h1>
        <p>This page is accessible to <strong>Admins</strong> only.</p>

        <div class="warning-box">
          <span class="icon">⚠️</span>
          <div>
            <strong>Elevated Privileges</strong>
            <p>Actions performed here affect the entire system.</p>
          </div>
        </div>

        <div class="actions">
          <button class="action-btn">Manage Users</button>
          <button class="action-btn">System Settings</button>
          <button class="action-btn">View Audit Logs</button>
          <button class="action-btn danger">Purge Cache</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page { padding: 2rem; max-width: 700px; margin: 0 auto; }
    .card { background: white; border-radius: 12px; padding: 2rem; box-shadow: 0 2px 12px rgba(0,0,0,0.08); }
    .badge {
      display: inline-block; background: #fed7d7; color: #c53030;
      padding: 0.2rem 0.75rem; border-radius: 999px; font-size: 0.75rem;
      font-weight: 700; text-transform: uppercase; margin-bottom: 0.75rem;
    }
    h1 { margin: 0 0 0.5rem; color: #1a1a2e; }
    p { color: #555; margin: 0; }
    .warning-box {
      display: flex; gap: 1rem; align-items: flex-start;
      background: #fffbeb; border: 1px solid #f6e05e; border-radius: 8px;
      padding: 1rem; margin: 1.5rem 0;
    }
    .icon { font-size: 1.5rem; }
    .warning-box strong { display: block; color: #744210; margin-bottom: 0.25rem; }
    .warning-box p { color: #92400e; font-size: 0.85rem; }
    .actions { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.75rem; }
    .action-btn {
      padding: 0.75rem; border: 1px solid #e2e8f0; background: #f7fafc;
      border-radius: 8px; cursor: pointer; font-size: 0.9rem; color: #4a5568;
      transition: background 0.15s;
    }
    .action-btn:hover { background: #edf2f7; }
    .action-btn.danger { background: #fff5f5; color: #c53030; border-color: #fed7d7; }
    .action-btn.danger:hover { background: #fed7d7; }
  `],
})
export class AdminComponent {}
