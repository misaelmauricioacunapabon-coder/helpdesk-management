import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Category } from '../../../core/models/category';
import { Categories } from '../../../core/services/categories';
import { Tickets } from '../../../core/services/tickets';

@Component({
  selector: 'app-ticket-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './ticket-form.html',
  styleUrl: './ticket-form.css',
})
export class TicketForm {
  private tickets = inject(Tickets);
  private router = inject(Router);

  form = inject(FormBuilder).nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(150)]],
    description: ['', [Validators.required, Validators.minLength(10)]],
    category_id: [0, [Validators.required, Validators.min(1)]],
  });
  categories = signal<Category[]>([]);
  loading = signal(false);
  message = signal('');

  constructor() {
    inject(Categories).list().subscribe({
      next: (res) => this.categories.set(res.data.filter((c) => c.is_active)),
      error: () => this.message.set('No se pudieron cargar las categorías'),
    });
  }

  submit() {
    this.loading.set(true);
    this.message.set('');

    this.tickets.create(this.form.getRawValue()).subscribe({
      next: (res) => this.router.navigate(['/tickets', res.data.id]),
      error: (err) => {
        this.message.set(err.error?.message ?? 'No se pudo crear el ticket');
        this.loading.set(false);
      },
    });
  }
}
