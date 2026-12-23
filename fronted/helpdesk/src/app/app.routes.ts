import { Routes } from '@angular/router';
import { authGuard, roleGuard } from './core/guards/auth-guard';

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
    {
      path: 'tickets',
      loadComponent: () => import('./features/tickets/ticket-list/ticket-list').then((m) => m.TicketList),
      },
       {
        path: 'tickets/new',
        canActivate: [roleGuard('CLIENT')],
        loadComponent: () => import('./features/tickets/ticket-form/ticket-form').then((m) => m.TicketForm),
      },
      {
        path: 'tickets/:id',
        loadComponent: () => import('./features/tickets/ticket-detail/ticket-detail').then((m) => m.TicketDetail),
      },
      {
        path: 'admin/categories',
        canActivate: [roleGuard('ADMIN')],
        loadComponent: () =>
          import('./features/categories/category-admin/category-admin').then((m) => m.CategoryAdmin),
      },
      {
        path: 'admin/users',
        canActivate: [roleGuard('ADMIN')],
        loadComponent: () => import('./features/users/user-admin/user-admin').then((m) => m.UserAdmin),
},
           
  ],
},
{ path: '**', redirectTo: 'login' },

];
