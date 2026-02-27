import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/auth/auth.service';
import { Role } from '../../core/models/user.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="login-container">
      <div class="login-card">
        <h1 class="title">ng-auth-app</h1>
        <p class="subtitle">Angular 17+ OAuth + JWT + RBAC Demo</p>

        <div class="section">
          <h2>Google OAuth</h2>
          <button class="btn btn-google" (click)="loginWithGoogle()">
            <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
              <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/>
              <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
              <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
            </svg>
            Sign in with Google
          </button>
          <p class="hint">Requires a Google OAuth Client ID configured in auth.service.ts</p>
        </div>

        <div class="divider"><span>or use mock login</span></div>

        <div class="section">
          <h2>Mock Login (Dev / Demo)</h2>
          <p class="hint">No credentials required — generates a local JWT</p>
          <div class="mock-buttons">
            <button class="btn btn-admin" (click)="mockLogin(Role.Admin)">Login as Admin</button>
            <button class="btn btn-manager" (click)="mockLogin(Role.Manager)">Login as Manager</button>
            <button class="btn btn-user" (click)="mockLogin(Role.User)">Login as User</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 1rem;
    }
    .login-card {
      background: white;
      border-radius: 12px;
      padding: 2.5rem;
      width: 100%;
      max-width: 420px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    }
    .title {
      margin: 0 0 0.25rem;
      font-size: 1.75rem;
      font-weight: 700;
      color: #1a1a2e;
    }
    .subtitle {
      margin: 0 0 2rem;
      color: #666;
      font-size: 0.875rem;
    }
    .section h2 {
      margin: 0 0 1rem;
      font-size: 1rem;
      font-weight: 600;
      color: #444;
    }
    .btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      width: 100%;
      padding: 0.75rem 1rem;
      border: none;
      border-radius: 8px;
      font-size: 0.95rem;
      font-weight: 500;
      cursor: pointer;
      transition: transform 0.1s, box-shadow 0.1s;
    }
    .btn:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(0,0,0,0.15); }
    .btn:active { transform: translateY(0); }
    .btn-google { background: #fff; border: 1px solid #ddd; color: #333; }
    .btn-google:hover { background: #f8f8f8; }
    .hint { margin: 0.5rem 0 0; font-size: 0.75rem; color: #999; }
    .divider {
      display: flex;
      align-items: center;
      margin: 1.5rem 0;
      color: #bbb;
      font-size: 0.8rem;
    }
    .divider::before, .divider::after {
      content: '';
      flex: 1;
      height: 1px;
      background: #e0e0e0;
    }
    .divider span { padding: 0 0.75rem; }
    .mock-buttons { display: flex; flex-direction: column; gap: 0.75rem; margin-top: 0.75rem; }
    .btn-admin { background: #e53e3e; color: white; }
    .btn-manager { background: #dd6b20; color: white; }
    .btn-user { background: #3182ce; color: white; }
  `],
})
export class LoginComponent {
  protected readonly authService = inject(AuthService);
  protected readonly Role = Role;

  loginWithGoogle(): void {
    this.authService.loginWithGoogle();
  }

  mockLogin(role: Role): void {
    this.authService.mockLogin(role);
  }
}
