import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const roleGuard: CanActivateFn = (route) => {

  const role = localStorage.getItem('rol');
  const expectedRole = route.data['role'];

  if (role === expectedRole) {
    return true;
  }

  return inject(Router).createUrlTree(['/']);
};