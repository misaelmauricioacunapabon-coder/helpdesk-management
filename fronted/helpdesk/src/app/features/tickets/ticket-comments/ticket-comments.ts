import { DatePipe } from '@angular/common';
import { Component, inject, input, output, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { TicketComment } from '../../../core/models/ticket';
import { Tickets } from '../../../core/services/tickets';


@Component({
  selector: 'app-ticket-comments',
  imports: [DatePipe, ReactiveFormsModule],
  templateUrl: './ticket-comments.html',
  styleUrl: './ticket-comments.css',
})
export class TicketComments {
  ticketId = input.required<string>();
  comments = input.required<TicketComment[]>();
  posted = output<void>();

  private api = inject(Tickets);

  message = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.maxLength(1000)],
  });
  sending = signal(false);
  error = signal('');

  send() {
    const text = this.message.value.trim();
    if (!text) return;

    this.sending.set(true);
    this.error.set('');

    this.api.addComment(this.ticketId(), text).subscribe({
      next: () => {
        this.message.reset();
        this.sending.set(false);
        this.posted.emit();
      },
      error: (err) => {
        this.error.set(err.error?.message ?? 'No se pudo enviar el comentario');
        this.sending.set(false);
      },
    });
  }
}
