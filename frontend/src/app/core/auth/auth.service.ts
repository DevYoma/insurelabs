import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, map, Observable, of, switchMap, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiSuccessResponse } from '../services/api.types';
import {
  AppUser,
  CurrentUserPayload,
  LoginPayload,
  RegisterPayload,
  RoleName,
  WalletSummary,
} from './auth.types';

const STAFF_ROLES: RoleName[] = ['underwriter', 'claims_officer', 'administrator'];

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly apiBaseUrl = environment.apiBaseUrl;

  // Private writable signals — only AuthService can mutate auth state
  private readonly _user = signal<AppUser | null>(null);
  private readonly _roles = signal<RoleName[]>([]);
  private readonly _wallet = signal<WalletSummary | null>(null);
  private readonly _initialized = signal(false);

  // Public read-only signals for components & guards
  readonly user = this._user.asReadonly();
  readonly roles = this._roles.asReadonly();
  readonly wallet = this._wallet.asReadonly();
  readonly initialized = this._initialized.asReadonly();

  // Derived (computed) signals — auto-recalculate whenever _user or _roles change
  readonly isAuthenticated = computed(() => this._user() !== null);
  readonly isCustomer = computed(() => this._roles().includes('customer'));
  readonly isStaff = computed(() => this._roles().some((role) => STAFF_ROLES.includes(role)));
  readonly defaultDashboardRoute = computed(() =>
    this.isStaff() ? '/staff/dashboard' : '/customer/dashboard'
  );

  /**
   * Restores the active session from GET /api/v1/auth/me.
   * Called automatically on app startup via provideAppInitializer().
   */
  loadCurrentUser(): Observable<CurrentUserPayload | null> {
    return this.http
      .get<ApiSuccessResponse<CurrentUserPayload>>(`${this.apiBaseUrl}/auth/me`)
      .pipe(
        map((res) => res.data),
        tap((data) => {
          this.setSessionState(data);
          this._initialized.set(true);
        }),
        catchError(() => {
          this.clearSessionState();
          this._initialized.set(true);
          return of(null);
        })
      );
  }

  /**
   * Registers a new customer account (auto-provisions profile, customer role, and NGN 0.00 wallet).
   */
  register(payload: RegisterPayload): Observable<CurrentUserPayload> {
    return this.http
      .post<ApiSuccessResponse<CurrentUserPayload>>(`${this.apiBaseUrl}/auth/register`, payload)
      .pipe(
        map((res) => res.data),
        tap((data) => {
          this.setSessionState(data);
          this._initialized.set(true);
        })
      );
  }

  /**
   * Signs in via Better Auth, then immediately fetches /auth/me to load app_user, roles, and wallet.
   */
  login(payload: LoginPayload): Observable<CurrentUserPayload | null> {
    return this.http
      .post(`${this.apiBaseUrl}/auth/sign-in/email`, {
        email: payload.email.trim().toLowerCase(),
        password: payload.password,
      })
      .pipe(switchMap(() => this.loadCurrentUser()));
  }

  /**
   * Ends the Better Auth session on the server, clears local Signals, and redirects to /login.
   */
  logout(): Observable<void> {
    return this.http.post(`${this.apiBaseUrl}/auth/sign-out`, {}).pipe(
      catchError(() => of(null)),
      tap(() => {
        this.clearSessionState();
        this.router.navigateByUrl('/login');
      }),
      map(() => undefined)
    );
  }

  requestPasswordReset(email: string): Observable<unknown> {
    return this.http.post(`${this.apiBaseUrl}/auth/request-password-reset`, {
      email: email.trim().toLowerCase(),
      redirectTo: `${window.location.origin}/reset-password`,
    });
  }

  hasRole(allowedRoles: RoleName[]): boolean {
    return this._roles().some((role) => allowedRoles.includes(role));
  }

  private setSessionState(data: CurrentUserPayload): void {
    this._user.set(data.user);
    this._roles.set(data.roles);
    this._wallet.set(data.wallet);
  }

  private clearSessionState(): void {
    this._user.set(null);
    this._roles.set([]);
    this._wallet.set(null);
  }
}
