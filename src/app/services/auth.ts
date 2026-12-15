import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { AuthResponse, LoginRequest } from '../models/auth.model';
import { CreateUser, User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly apiUrl = 'http://localhost:3000';
  private readonly TOKEN_KEY = 'todo_jwt_token';

  private readonly _token = signal<string | null>(
    isPlatformBrowser(this.platformId) ? localStorage.getItem(this.TOKEN_KEY) : null
  );

  readonly isAuthenticated = computed(() => !!this._token());

  getToken(): string | null {
    return this._token();
  }

  login(credenciales: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/auth/login`, credenciales).pipe(
      tap((respuesta) => {
        if (isPlatformBrowser(this.platformId)) {
          localStorage.setItem(this.TOKEN_KEY, respuesta.access_token);
        }
        this._token.set(respuesta.access_token);
      })
    );
  }

  registrar(datosUsuario: CreateUser): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/users`, datosUsuario);
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.TOKEN_KEY);
    }
    this._token.set(null);
    this.router.navigate(['/auth']);
  }
}