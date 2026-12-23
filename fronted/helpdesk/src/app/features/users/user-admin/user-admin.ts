import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { Pagination } from '../../../core/models/ticket';
import { Role, UserListItem } from '../../../core/models/user';
import { Auth } from '../../../core/services/auth';
import { Users } from '../../../core/services/users';


@Component({
  selector: 'app-user-admin',
  imports: [ReactiveFormsModule],
  templateUrl: './user-admin.html',
  styleUrl: './user-admin.css',
})
export class UserAdmin {
  private api = inject(Users);
  auth = inject(Auth);

  form = inject(FormBuilder).nonNullable.group({
    full_name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
    password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(72)]],
    phone: ['', Validators.maxLength(20)],
    role: ['TECHNICIAN' as 'TECHNICIAN' | 'CLIENT'],
  });

  users = signal<UserListItem[]>([]);
  pagination = signal<Pagination | null>(null);
  busy = signal(false);
  message = signal('');
  private page = 1;
  private roleFilter?: Role;

  constructor() {
    this.load();
  }

  setRole(value: string) {
    this.roleFilter = (value || undefined) as Role | undefined;
    this.page = 1;
    this.load();
  }

  goTo(page: number) {
    this.page = page;
    this.load();
  }

  create() {
    const { phone, ...rest } = this.form.getRawValue();

    this.run(
      this.api.create({ ...rest, phone: phone.trim() || undefined }),
      'Usuario creado correctamente',
      () => this.form.reset({ role: 'TECHNICIAN' }),
    );
  }

  toggle(user: UserListItem) {
    this.run(
      this.api.setStatus(user.id, !user.is_active),
      user.is_active ? 'Usuario desactivado' : 'Usuario activado',
    );
  }

  private load() {
    this.api.list(this.page, this.roleFilter).subscribe({
      next: (res) => {
        this.users.set(res.data);
        this.pagination.set(res.pagination);
      },
      error: (err) => this.message.set(err.error?.message ?? 'No se pudieron cargar los usuarios'),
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
