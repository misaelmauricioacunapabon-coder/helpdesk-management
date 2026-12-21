import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [

    {
    path: 'health',
    loadComponent: () =>
      import('./features/health/health-check/health-check').then((m) => m.HealthCheck),
  },
  {
    path: '',
    loadComponent: () =>
      import('./layouts/auth-layout/auth-layout').then((m) => m.AuthLayout),
    children: [
      {
        path: 'login',
        loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
      },
      {
        path: 'register',
        loadComponent: () => import('./features/auth/register/register').then((m) => m.Register),
      },
      { path: '', pathMatch: 'full', redirectTo: 'login' },
    ],
  },
  {
  path: '',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./layouts/main-layout/main-layout').then((m) => m.MainLayout),
  children: [
    {
      path: 'dashboard',
      loadComponent: () => import('./features/dashboard/home/home').then((m) => m.Home),
    },
  ],
},
{ path: '**', redirectTo: 'login' },

];
