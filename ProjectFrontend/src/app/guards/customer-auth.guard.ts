import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const customerAuthGuard: CanActivateFn = (route, state) => {

  const router = inject(Router);

  const customerId = localStorage.getItem('customerId');

  if (customerId && customerId !== 'null') {
    return true;
  }

  return router.parseUrl('/');
};
