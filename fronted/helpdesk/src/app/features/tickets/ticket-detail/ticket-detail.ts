import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TicketDetail as TicketDetailModel } from '../../../core/models/ticket';
import { Tickets } from '../../../core/services/tickets';
import { TicketComments } from '../ticket-comments/ticket-comments';
import { TicketActions } from '../ticket-actions/ticket-actions';
import { StatusBadge } from '../../../shared/components/status-badge';
import { PriorityBadge } from '../../../shared/components/priority-badge';

@Component({
  selector: 'app-ticket-detail',
  imports: [DatePipe, RouterLink, TicketComments, TicketActions, StatusBadge, PriorityBadge],
  templateUrl: './ticket-detail.html',
  styleUrl: './ticket-detail.css',
})
export class TicketDetail {
  private api = inject(Tickets);
  private id = inject(ActivatedRoute).snapshot.paramMap.get('id')!;

  ticket = signal<TicketDetailModel | null>(null);
  error = signal('');

  constructor() {
     this.load();
  }
  load() {
    this.api.getById(this.id).subscribe({
      next: (res) => this.ticket.set(res.data),
      error: (err) => this.error.set(err.error?.message ?? 'No se pudo cargar el ticket'),
    });
  }
}
