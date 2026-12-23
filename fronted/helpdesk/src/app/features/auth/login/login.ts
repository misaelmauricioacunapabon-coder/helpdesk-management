import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../../core/services/auth';
import { Router,RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
   private auth = inject(Auth);
  private router = inject(Router);
  form = inject(FormBuilder).nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });
  loading = signal(false);
  message = signal('');

  submit() {
    this.loading.set(true);
    this.message.set('');

    this.auth.login(this.form.getRawValue()).subscribe({
      next: (res) => {
        this.message.set(`Bienvenido, ${res.data.user.full_name} (${res.data.user.role})`);
        this.loading.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.message.set(err.error?.message ?? 'No se pudo conectar con el servidor');
        this.loading.set(false);
      },
    });
  }
}
