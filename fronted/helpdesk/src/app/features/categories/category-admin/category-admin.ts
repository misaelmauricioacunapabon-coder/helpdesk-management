import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { Category } from '../../../core/models/category';
import { Categories } from '../../../core/services/categories';

@Component({
  selector: 'app-category-admin',
  imports: [ReactiveFormsModule],
  templateUrl: './category-admin.html',
  styleUrl: './category-admin.css',
})
export class CategoryAdmin {
  private api = inject(Categories);

  form = inject(FormBuilder).nonNullable.group({
    name: ['', Validators.required],
    description: [''],
  });
  categories = signal<Category[]>([]);
  editingId = signal<number | null>(null);
  busy = signal(false);
  message = signal('');

  constructor() {
    this.load();
  }

  edit(category: Category) {
    this.editingId.set(category.id);
    this.form.setValue({ name: category.name, description: category.description ?? '' });
  }

  cancelEdit() {
    this.editingId.set(null);
    this.form.reset();
  }

  save() {
    const { name, description } = this.form.getRawValue();
    const input = { name: name.trim(), description: description.trim() || undefined };
    const id = this.editingId();

    this.run(
      id ? this.api.update(id, input) : this.api.create(input),
      id ? 'Categoría actualizada' : 'Categoría creada',
      () => this.cancelEdit(),
    );
  }

  toggle(category: Category) {
    this.run(
      this.api.setStatus(category.id, !category.is_active),
      category.is_active ? 'Categoría desactivada' : 'Categoría activada',
    );
  }

  private load() {
    this.api.list().subscribe({
      next: (res) => this.categories.set(res.data),
      error: () => this.message.set('No se pudieron cargar las categorías'),
    });
  }

  private run(request: Observable<unknown>, success: string, onDone?: () => void) {
    this.busy.set(true);
    this.message.set('');

    request.subscribe({
      next: () => {
        this.busy.set(false);
        this.message.set(success);
        onDone?.();
        this.load();
      },
      error: (err) => {
        this.busy.set(false);
        this.message.set(err.error?.message ?? 'No se pudo completar la acción');
      },
    });
  }
}