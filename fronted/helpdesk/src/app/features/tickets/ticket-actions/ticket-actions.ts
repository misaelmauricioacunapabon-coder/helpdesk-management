import { Component, computed, inject, input, output, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { Ticket, TicketStatus } from '../../../core/models/ticket';
import { UserListItem } from '../../../core/models/user';
import { Auth } from '../../../core/services/auth';
import { Tickets } from '../../../core/services/tickets';
import { Users } from '../../../core/services/users';

const NEXT_STATUS: Record<TicketStatus, TicketStatus[]> = {
  OPEN: ['IN_PROGRESS'],
  IN_PROGRESS: ['RESOLVED'],
  RESOLVED: ['CLOSED'],
  CLOSED: [],
};

@Component({
  selector: 'app-ticket-actions',
  templateUrl: './ticket-actions.html',
  styleUrl: './ticket-actions.css',
})
export class TicketActions {
  ticket = input.required<Ticket>();
  changed = output<void>();

  private auth = inject(Auth);
  private api = inject(Tickets);

  technicians = signal<UserListItem[]>([]);
  busy = signal(false);
  message = signal('');

  isAdmin = computed(() => this.auth.user()?.role === 'ADMIN');

  nextStatuses = computed<TicketStatus[]>(() => {
    const role = this.auth.user()?.role;
    if (role !== 'ADMIN' && role !== 'TECHNICIAN') return [];

    const status = this.ticket().status;
    const options = [...NEXT_STATUS[status]];

    // Tu backend solo permite reabrir al ADMIN.
    if (role === 'ADMIN' && (status === 'RESOLVED' || status === 'CLOSED')) {
      options.push('IN_PROGRESS');
    }
    return options;
  });

  constructor() {
    if (this.isAdmin()) {
      inject(Users).listTechnicians().subscribe({
        next: (list) => this.technicians.set(list),
        error: () => this.message.set('No se pudo cargar la lista de técnicos'),
      });
    }
  }

  assign(value: string) {
    this.run(this.api.assign(this.ticket().id, value || null), 'Asignación guardada');
  }

  changeStatus(status: TicketStatus, note: string) {
    this.run(this.api.changeStatus(this.ticket().id, status, note), 'Estado actualizado');
  }

  private run(request: Observable<unknown>, successMessage: string) {
    this.busy.set(true);
    this.message.set('');

    request.subscribe({
      next: () => {
        this.busy.set(false);
        this.message.set(successMessage);
        this.changed.emit();
      },
      error: (err) => {
        this.busy.set(false);
        this.message.set(err.error?.message ?? 'No se pudo completar la acción');
      },
    });
  }
}