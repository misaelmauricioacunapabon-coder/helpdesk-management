import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { PaginatedResponse } from '../models/ticket';

import { ApiResponse, Role, UserListItem } from '../models/user';


@Injectable({ providedIn: 'root' })
export class Users {
  private http = inject(HttpClient);

  listTechnicians() {
    const params = new HttpParams().set('role', 'TECHNICIAN').set('limit', '100');

    return this.http
      .get<PaginatedResponse<UserListItem>>(`${environment.apiUrl}/users`, { params })
      .pipe(
        map((res) => res.data.filter((u) => u.roles.name === 'TECHNICIAN' && u.is_active)),
      );
  }

  //gestion user
  list(page: number, role?: Role) {
  let params = new HttpParams().set('page', page).set('limit', 10);
  if (role) params = params.set('role', role);

      return this.http.get<PaginatedResponse<UserListItem>>(`${environment.apiUrl}/users`, { params });
    }

    create(input: {
      full_name: string;
      email: string;
      password: string;
      phone?: string;
      role: 'TECHNICIAN' | 'CLIENT';
    }) {
      return this.http.post<ApiResponse<UserListItem>>(`${environment.apiUrl}/users`, input);
    }

    setStatus(id: string, is_active: boolean) {
      return this.http.patch<ApiResponse<UserListItem>>(`${environment.apiUrl}/users/${id}/status`, {
        is_active,
      });
    }
}