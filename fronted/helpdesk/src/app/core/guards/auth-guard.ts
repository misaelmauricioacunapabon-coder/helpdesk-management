import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { Role } from '../models/user';
import { Auth } from '../services/auth';


export const authGuard: CanActivateFn = () => {
  const auth = inject(Auth);
  const login = inject(Router).createUrlTree(['/login']);

  if (!localStorage.getItem('token')) return login;
  if (auth.user()) return true;

  return auth.loadUser().pipe(
    map(() => true),
    catchError(() => of(login)),
  );
};

export const roleGuard = (...roles: Role[]): CanActivateFn => () => {
  const role = inject(Auth).user()?.role;
  return (!!role && roles.includes(role)) || inject(Router).createUrlTree(['/dashboard']);
};
