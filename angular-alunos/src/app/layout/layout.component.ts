import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../core/services/auth.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
   <div class="container-main">
      <!-- Navbar -->
      <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
        <div class="container-fluid">
          <a class="navbar-brand fw-bold" href="#">Gerenciador de Alunos e Escolas</a>
          <button
            class="btn btn-outline-light d-md-none me-2"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#sidebarMobile">
            ☰
          </button>
          <div class="collapse navbar-collapse">
            <ul class="navbar-nav ms-auto">
              <li class="nav-item">
                <button class="btn btn-outline-light" (click)="logout()">Sair</button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div class="d-flex flex-grow-1">
        <nav class="sidebar d-none d-md-block col-md-2">
          <div class="nav flex-column">
            <a class="nav-link"
              routerLink="/alunos"
              routerLinkActive="active">
              <i class="bi bi-people"></i> Alunos
            </a>
            <a class="nav-link"
              routerLink="/escolas"
              routerLinkActive="active">
              <i class="bi bi-building"></i> Escolas
            </a>
          </div>
        </nav>
        <main class="content-wrapper col-md-10 w-100 p-3">
          <router-outlet></router-outlet>
        </main>
      </div>     
      <div
        class="offcanvas offcanvas-start d-md-none"
        tabindex="-1"
        id="sidebarMobile">
        <div class="offcanvas-header">
          <h5 class="offcanvas-title">Menu</h5>
          <button
            type="button"
            class="btn-close"
            data-bs-dismiss="offcanvas"
          ></button>
        </div>
        <div class="offcanvas-body">
          <a class="nav-link"
            routerLink="/alunos"
            routerLinkActive="active"
            data-bs-dismiss="offcanvas" >
            <i class="bi bi-people"></i> Alunos
          </a>
          <a
            class="nav-link"
            routerLink="/escolas"
            routerLinkActive="active"
            data-bs-dismiss="offcanvas"
          >
            <i class="bi bi-building"></i> Escolas
          </a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container-main {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }

    .sidebar {
      background-color: #f8f9fa;
      padding-top: 1rem;
      min-height: 100%;
      border-right: 1px solid #dee2e6;
    }

    .nav-link {
      padding: 0.75rem 1rem;
      color: #333;
      border-left: 3px solid transparent;
      transition: all 0.3s ease;
      cursor: pointer;
    }

    .nav-link:hover {
      background-color: #e9ecef;
      border-left-color: #0d6efd;
    }

    .nav-link.active {
      background-color: #e7f1ff;
      border-left-color: #0d6efd;
      color: #0d6efd;
      font-weight: 500;
    }

    .content-wrapper {
      background-color: #fff;
    }
  `]
})
export class LayoutComponent {
  constructor(private authService: AuthService, private router: Router) {}

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
