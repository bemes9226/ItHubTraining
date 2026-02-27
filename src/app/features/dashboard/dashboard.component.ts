import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { Role } from '../../core/models/user.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="page">
      <div class="card">
        <h1>Dashboard</h1>
        <p class="welcome">Welcome back, <strong>{{ user()?.name }}</strong>!</p>

        <div class="info-grid">
          <div class="info-item">
            <span class="label">Email</span>
            <span class="value">{{ user()?.email }}</span>
          </div>
          <div class="info-item">
            <span class="label">Roles</span>
            <span class="value">
              <span *ngFor="let role of user()?.roles" class="role-badge" [class]="'role-' + role.toLowerCase()">
                {{ role }}
              </span>
            </span>
          </div>
        </div>

        <div class="access-panel">
          <h2>Your Access Level</h2>
          <div class="access-grid">
            <div class="access-item" [class.accessible]="true">
              <span>Dashboard</span>
              <span class="check">✓</span>
            </div>
            <div class="access-item" [class.accessible]="hasManagerAccess()">
              <span>Manager Panel</span>
              <span>{{ hasManagerAccess() ? '✓' : '✗' }}</span>
            </div>
            <div class="access-item" [class.accessible]="hasAdminAccess()">
              <span>Admin Panel</span>
              <span>{{ hasAdminAccess() ? '✓' : '✗' }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page { padding: 2rem; max-width: 700px; margin: 0 auto; }
    .card { background: white; border-radius: 12px; padding: 2rem; box-shadow: 0 2px 12px rgba(0,0,0,0.08); }
    h1 { margin: 0 0 0.5rem; color: #1a1a2e; }
    .welcome { color: #555; margin-bottom: 1.5rem; }
    .info-grid { display: flex; flex-direction: column; gap: 1rem; margin-bottom: 2rem; }
    .info-item { display: flex; gap: 1rem; align-items: center; }
    .label { font-weight: 600; color: #888; min-width: 60px; font-size: 0.85rem; text-transform: uppercase; }
    .value { color: #333; display: flex; gap: 0.5rem; flex-wrap: wrap; }
    .role-badge {
      padding: 0.2rem 0.6rem; border-radius: 999px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase;
    }
    .role-admin { background: #fed7d7; color: #c53030; }
    .role-manager { background: #feebc8; color: #c05621; }
    .role-user { background: #bee3f8; color: #2b6cb0; }
    .access-panel h2 { font-size: 1rem; color: #555; margin: 0 0 1rem; }
    .access-grid { display: flex; flex-direction: column; gap: 0.5rem; }
    .access-item {
      display: flex; justify-content: space-between; align-items: center;
      padding: 0.75rem 1rem; border-radius: 8px; background: #f5f5f5; color: #999;
    }
    .access-item.accessible { background: #f0fff4; color: #276749; }
    .check { font-weight: bold; }
  `],
})
export class DashboardComponent {
  protected readonly authService = inject(AuthService);
  protected readonly user = this.authService.currentUser;
  protected readonly Role = Role;

  hasManagerAccess(): boolean {
    return this.authService.hasAnyRole([Role.Admin, Role.Manager]);
  }

  hasAdminAccess(): boolean {
    return this.authService.hasRole(Role.Admin);
  }
}
