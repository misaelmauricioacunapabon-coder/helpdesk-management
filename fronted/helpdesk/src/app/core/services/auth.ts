import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, AuthData, User } from '../models/user';
import { signal } from '@angular/core';
import { Router } from '@angular/router';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  private http = inject(HttpClient);

  login(credentials: { email: string; password: string }) {
    return this.http
      .post<ApiResponse<AuthData>>(`${environment.apiUrl}/auth/login`, credentials)
      .pipe(tap((res) => localStorage.setItem('token', res.data.token)));
  }

  // dentro de la clase:
private router = inject(Router);
user = signal<User | null>(null);

loadUser() {
  return this.http.get<ApiResponse<User>>(`${environment.apiUrl}/auth/me`).pipe(
    map((res) => res.data),
    tap((user) => this.user.set(user)),
  );
}

logout() {
  localStorage.removeItem('token');
  this.user.set(null);
  this.router.navigate(['/login']);
}

//registro metodo
register(input: { full_name: string; email: string; password: string; phone?: string }) {
  return this.http
    .post<ApiResponse<AuthData>>(`${environment.apiUrl}/auth/register`, input)
    .pipe(tap((res) => {
      localStorage.setItem('token', res.data.token);
      this.user.set(res.data.user);
    }));
}
  
}
