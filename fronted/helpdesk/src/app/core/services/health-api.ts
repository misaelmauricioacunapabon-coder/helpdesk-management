import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment';


@Injectable({
  providedIn: 'root',
})
export class HealthApi {
  private http = inject(HttpClient);

  check() {
    return this.http.get(`${environment.apiUrl}/health`);
  }
}
