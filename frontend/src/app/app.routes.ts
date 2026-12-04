import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/auth/auth.guard';
import { HomePage } from './pages/home/home.page';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'TAM Holding Group — Investing from Qatar' },

  // Admin pages are lazy-loaded: visitors of the public site never download their code
  {
    path: 'admin/login',
    canActivate: [guestGuard],
    title: 'Admin login — TAM',
    loadComponent: () => import('./pages/admin/login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'admin',
    canActivate: [authGuard],
    title: 'Inquiries — TAM Admin',
    loadComponent: () => import('./pages/admin/dashboard/dashboard.page').then((m) => m.DashboardPage),
  },

  { path: '**', redirectTo: '' },
];
