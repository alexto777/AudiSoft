import { Routes } from '@angular/router';
import { DashboardComponent } from './layout/dashboard/dashboard.component';

export const routes: Routes = [
  {
    path: '',
    component: DashboardComponent,
    children: [
      {
        path: 'estudiantes',
        loadComponent: () =>
          import('./pages/estudiantes/estudiantes.component')
            .then(m => m.EstudiantesComponent)
      },
      {
        path: 'estudiantes/:id/notas',
        loadComponent: () =>
          import('./pages/notas/notas.component')
            .then(m => m.NotasComponent)
      },
      {
        path: 'notas',
        loadComponent: () =>
          import('./pages/notas/notas.component')
            .then(m => m.NotasComponent)
      },
      {
        path: 'profesores',
        loadComponent: () =>
          import('./pages/profesores/profesores.component')
            .then(m => m.ProfesoresComponent)
      },
      { path: '', redirectTo: 'estudiantes', pathMatch: 'full' }
    ]
  }
];
