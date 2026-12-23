import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashboardStats } from '../../../core/models/stats';
import { TicketPriority, TicketStatus } from '../../../core/models/ticket';
import { Auth } from '../../../core/services/auth';
import { Stats } from '../../../core/services/stats';


@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  auth = inject(Auth);

  stats = signal<DashboardStats | null>(null);
  error = signal('');

  statuses: TicketStatus[] = ['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'];
  priorities: TicketPriority[] = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];

  statusLabels: Record<TicketStatus, string> = {
    OPEN: 'Abiertos',
    IN_PROGRESS: 'En progreso',
    RESOLVED: 'Resueltos',
    CLOSED: 'Cerrados',
  };
  priorityLabels: Record<TicketPriority, string> = {
    LOW: 'Baja',
    MEDIUM: 'Media',
    HIGH: 'Alta',
    CRITICAL: 'Crítica',
  };

  constructor() {
    if (this.auth.user()?.role === 'ADMIN') {
      inject(Stats).get().subscribe({
        next: (res) => this.stats.set(res.data),
        error: (err) => this.error.set(err.error?.message ?? 'No se pudieron cargar las estadísticas'),
      });
    }
  }
}
