import { Routes } from '@angular/router';
import { authGuard, adminGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./features/auth/login').then(m => m.Login) },
  { path: 'registro', loadComponent: () => import('./features/auth/registro').then(m => m.Registro) },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./features/home/home').then(m => m.Home),
  },
  {
    path: 'duenos',
    canActivate: [authGuard],
    loadComponent: () => import('./features/duenos/lista-duenos').then(m => m.ListaDuenos),
  },
  {
    path: 'duenos/nuevo',
    canActivate: [authGuard, adminGuard],
    loadComponent: () => import('./features/duenos/formulario-dueno').then(m => m.FormularioDueno),
  },
  {
    path: 'duenos/:id/editar',
    canActivate: [authGuard, adminGuard],
    loadComponent: () => import('./features/duenos/formulario-dueno').then(m => m.FormularioDueno),
  },
  {
    path: 'mascotas',
    canActivate: [authGuard],
    loadComponent: () => import('./features/mascotas/lista-mascotas').then(m => m.ListaMascotas),
  },
  {
    path: 'mascotas/nueva',
    canActivate: [authGuard, adminGuard],
    loadComponent: () => import('./features/mascotas/formulario-mascota').then(m => m.FormularioMascota),
  },
  {
    path: 'mascotas/:id/editar',
    canActivate: [authGuard, adminGuard],
    loadComponent: () => import('./features/mascotas/formulario-mascota').then(m => m.FormularioMascota),
  },
  {
    path: 'mascotas/:id/historia',
    canActivate: [authGuard],
    loadComponent: () => import('./features/historia-clinica/historia-clinica').then(m => m.HistoriaClinicaComponent),
  },
  { path: '**', redirectTo: '' },
];
