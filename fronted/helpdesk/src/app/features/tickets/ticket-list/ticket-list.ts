import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Pagination, Ticket, TicketFilters } from '../../../core/models/ticket';
import { Tickets } from '../../../core/services/tickets';
import { Auth } from '../../../core/services/auth';
import { StatusBadge } from '../../../shared/components/status-badge';
import { PriorityBadge } from '../../../shared/components/priority-badge';


@Component({
  selector: 'app-ticket-list',
  imports: [RouterLink, DatePipe, StatusBadge, PriorityBadge],
  templateUrl: './ticket-list.html',
  styleUrl: './ticket-list.css',
})
export class TicketList {
  private api = inject(Tickets);
  auth = inject(Auth);

  tickets = signal<Ticket[]>([]);
  pagination = signal<Pagination | null>(null);
  loading = signal(false);
  error = signal('');
  private filters: TicketFilters = { page: 1, limit: 10 };

  constructor() {
    this.load();
  }

  setFilter(key: 'status' | 'priority', value: string) {
    this.filters = { ...this.filters, [key]: value || undefined, page: 1 };
    this.load();
  }

  goTo(page: number) {
    this.filters = { ...this.filters, page };
    this.load();
  }

  private load() {
    this.loading.set(true);
    this.error.set('');

    this.api.list(this.filters).subscribe({
      next: (res) => {
        this.tickets.set(res.data);
        this.pagination.set(res.pagination);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.error?.message ?? 'No se pudieron cargar los tickets');
        this.loading.set(false);
      },
    });
  }
}