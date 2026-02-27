import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { Role } from '../../core/models/user.model';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar">
      <div class="nav-brand">
        <a routerLink="/dashboard" class="brand-link">ng-auth-app</a>
      </div>

      <div class="nav-links" *ngIf="authService.isAuthenticated()">
        <a routerLink="/dashboard" routerLinkActive="active" class="nav-link">Dashboard</a>
        <a
          *ngIf="authService.hasAnyRole([Role.Admin, Role.Manager])"
          routerLink="/manager"
          routerLinkActive="active"
          class="nav-link"
        >Manager</a>
        <a
          *ngIf="authService.hasRole(Role.Admin)"
          routerLink="/admin"
          routerLinkActive="active"
          class="nav-link"
        >Admin</a>
      </div>

      <div class="nav-user" *ngIf="authService.isAuthenticated()">
        <div class="user-info">
          <span class="user-name">{{ authService.currentUser()?.name }}</span>
          <span class="user-roles">
            <span
              *ngFor="let role of authService.currentUser()?.roles"
              class="role-badge"
              [class]="'role-' + role.toLowerCase()"
            >{{ role }}</span>
          </span>
        </div>
        <button class="logout-btn" (click)="logout()">Logout</button>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 1.5rem; height: 60px; background: #1a1a2e;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3); position: sticky; top: 0; z-index: 100;
    }
    .brand-link { color: #a78bfa; font-size: 1.1rem; font-weight: 700; text-decoration: none; }
    .nav-links { display: flex; gap: 0.25rem; }
    .nav-link {
      color: #cbd5e0; text-decoration: none; padding: 0.4rem 0.75rem;
      border-radius: 6px; font-size: 0.9rem; transition: background 0.15s, color 0.15s;
    }
    .nav-link:hover { background: rgba(255,255,255,0.08); color: white; }
    .nav-link.active { background: rgba(167,139,250,0.2); color: #a78bfa; }
    .nav-user { display: flex; align-items: center; gap: 1rem; }
    .user-info { display: flex; flex-direction: column; align-items: flex-end; }
    .user-name { color: white; font-size: 0.85rem; font-weight: 500; }
    .user-roles { display: flex; gap: 0.3rem; margin-top: 0.15rem; }
    .role-badge {
      padding: 0.1rem 0.4rem; border-radius: 999px; font-size: 0.65rem;
      font-weight: 700; text-transform: uppercase;
    }
    .role-admin { background: #c53030; color: white; }
    .role-manager { background: #c05621; color: white; }
    .role-user { background: #2b6cb0; color: white; }
    .logout-btn {
      background: rgba(255,255,255,0.1); color: #cbd5e0; border: 1px solid rgba(255,255,255,0.15);
      padding: 0.4rem 0.9rem; border-radius: 6px; cursor: pointer; font-size: 0.85rem;
      transition: background 0.15s;
    }
    .logout-btn:hover { background: rgba(229,62,62,0.3); color: #feb2b2; border-color: #fc8181; }
  `],
})
export class NavbarComponent {
  protected readonly authService = inject(AuthService);
  protected readonly Role = Role;

  logout(): void {
    this.authService.logout();
  }
}
