import { JsonPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { HealthApi } from '../../../core/services/health-api';

@Component({
  selector: 'app-health-check',
  imports: [JsonPipe],
  templateUrl: './health-check.html',
  styleUrl: './health-check.css',
})
export class HealthCheck {
  data = signal<unknown>(null);
  error = signal('');

  constructor() {
    inject(HealthApi).check().subscribe({
      next: (res) => this.data.set(res),
      error: () => this.error.set('No se pudo conectar con el backend'),
    });
  }
}
