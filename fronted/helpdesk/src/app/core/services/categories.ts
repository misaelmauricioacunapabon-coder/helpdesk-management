import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Category } from '../models/category';
import { ApiResponse } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class Categories {
  private url = `${environment.apiUrl}/categories`;
  private http = inject(HttpClient);

    list() {
      return this.http.get<ApiResponse<Category[]>>(`${environment.apiUrl}/categories`);
    }
     create(input: { name: string; description?: string }) {
      return this.http.post<ApiResponse<Category>>(this.url, input);
    }

    update(id: number, input: { name: string; description?: string }) {
      return this.http.put<ApiResponse<Category>>(`${this.url}/${id}`, input);
    }

    setStatus(id: number, is_active: boolean) {
      return this.http.patch<ApiResponse<Category>>(`${this.url}/${id}/status`, { is_active });
    }
}
