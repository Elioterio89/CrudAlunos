import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { LayoutComponent } from './layout/layout.component';
import { AlunosListComponent } from './pages/alunos/alunos-list/alunos-list.component';
import { EscolasListComponent } from './pages/escolas/escolas-list/escolas-list.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'alunos',
        component: AlunosListComponent
      },
      {
        path: 'escolas',
        component: EscolasListComponent
      }
    ]
  }
];
