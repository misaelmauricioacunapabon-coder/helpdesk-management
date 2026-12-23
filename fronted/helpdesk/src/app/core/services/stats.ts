import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { DashboardStats } from '../models/stats';
import { ApiResponse } from '../models/user';

@Injectable({ providedIn: 'root' })
export class Stats {
  private http = inject(HttpClient);

  get() {
    return this.http.get<ApiResponse<DashboardStats>>(`${environment.apiUrl}/stats`);
  }
}