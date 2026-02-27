import { Injectable, signal, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { OAuthService, AuthConfig } from 'angular-oauth2-oidc';
import { jwtDecode } from 'jwt-decode';
import { AuthUser, Role } from '../models/user.model';

const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com';

const googleAuthConfig: AuthConfig = {
  issuer: 'https://accounts.google.com',
  redirectUri: window.location.origin,
  clientId: GOOGLE_CLIENT_ID,
  scope: 'openid profile email',
  responseType: 'code',
  strictDiscoveryDocumentValidation: false,
};

const TOKEN_KEY = 'auth_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly oauthService = inject(OAuthService);
  private readonly router = inject(Router);

  private readonly _currentUser = signal<AuthUser | null>(this.loadUserFromStorage());

  readonly currentUser = this._currentUser.asReadonly();
  readonly isAuthenticated = computed(() => this._currentUser() !== null);

  constructor() {
    this.configureGoogleOAuth();
  }

  private configureGoogleOAuth(): void {
    this.oauthService.configure(googleAuthConfig);
    this.oauthService.loadDiscoveryDocumentAndTryLogin().then(() => {
      if (this.oauthService.hasValidIdToken()) {
        const claims = this.oauthService.getIdentityClaims() as Record<string, unknown>;
        if (claims) {
          const idToken = this.oauthService.getIdToken();
          const user: AuthUser = {
            name: claims['name'] as string ?? 'Google User',
            email: claims['email'] as string ?? '',
            roles: [Role.User],
            token: idToken,
          };
          this.setCurrentUser(user);
          this.router.navigate(['/dashboard']);
        }
      }
    }).catch(() => {
      // Discovery failed — Google OAuth not configured; mock login still works
    });
  }

  loginWithGoogle(): void {
    this.oauthService.initCodeFlow();
  }

  mockLogin(role: Role): void {
    const roleMap: Record<Role, Role[]> = {
      [Role.Admin]: [Role.Admin, Role.Manager, Role.User],
      [Role.Manager]: [Role.Manager, Role.User],
      [Role.User]: [Role.User],
      [Role.Guest]: [Role.Guest],
    };

    const payload = {
      sub: `mock-${role.toLowerCase()}`,
      name: `Mock ${role}`,
      email: `${role.toLowerCase()}@example.com`,
      roles: roleMap[role],
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + 3600,
    };

    // Build a minimal JWT-shaped token (not cryptographically signed — dev only)
    const header = btoa(JSON.stringify({ alg: 'none', typ: 'JWT' }));
    const body = btoa(JSON.stringify(payload));
    const mockToken = `${header}.${body}.mock-signature`;

    const user: AuthUser = {
      name: payload.name,
      email: payload.email,
      roles: roleMap[role],
      token: mockToken,
    };

    this.setCurrentUser(user);
    this.router.navigate(['/dashboard']);
  }

  logout(): void {
    this.oauthService.logOut();
    sessionStorage.removeItem(TOKEN_KEY);
    this._currentUser.set(null);
    this.router.navigate(['/login']);
  }

  hasRole(role: Role): boolean {
    return this._currentUser()?.roles.includes(role) ?? false;
  }

  hasAnyRole(roles: Role[]): boolean {
    return roles.some(r => this.hasRole(r));
  }

  getToken(): string | null {
    return this._currentUser()?.token ?? null;
  }

  private setCurrentUser(user: AuthUser): void {
    sessionStorage.setItem(TOKEN_KEY, user.token);
    this._currentUser.set(user);
  }

  private loadUserFromStorage(): AuthUser | null {
    const token = sessionStorage.getItem(TOKEN_KEY);
    if (!token) return null;

    try {
      const decoded = jwtDecode<{ name: string; email: string; roles: Role[]; exp: number }>(token);
      if (decoded.exp && decoded.exp < Math.floor(Date.now() / 1000)) {
        sessionStorage.removeItem(TOKEN_KEY);
        return null;
      }
      return {
        name: decoded.name,
        email: decoded.email,
        roles: decoded.roles ?? [Role.User],
        token,
      };
    } catch {
      sessionStorage.removeItem(TOKEN_KEY);
      return null;
    }
  }
}
