import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginRequest } from '@app/core/models/auth.model';
import { AuthService } from '@app/core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-container">
      <div class="card login-card">
        <h2 class="text-center mb-4 fw-bold">Sistema de Alunos</h2>
        
        <div *ngIf="errorMessage" class="alert alert-danger" role="alert">
          {{ errorMessage }}
        </div>

        <form (ngSubmit)="login()" #loginForm="ngForm">
          <div class="mb-3">
            <label for="usuario" class="form-label">Usuário</label>
            <input 
              type="text" 
              class="form-control" 
              id="usuario"
              [(ngModel)]="loginRequest.sNome"
              name="usuario"
              required
              placeholder="Digite seu usuário">
          </div>

          <div class="mb-4">
            <label for="senha" class="form-label">Senha</label>
            <input 
              type="password" 
              class="form-control" 
              id="senha"
              [(ngModel)]="loginRequest.sSenha"
              name="senha"
              required
              placeholder="Digite sua senha">
          </div>

          <button 
            type="submit" 
            class="btn btn-primary w-100 fw-bold"
            [disabled]="loading">
            {{ loading ? 'Entrando...' : 'Entrar' }}
          </button>
        </form>

        <div class="text-center mt-3 text-muted">
          <small>Credenciais: TESTE / 123</small>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .login-card {
      width: 100%;
      max-width: 400px;
      padding: 2rem;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
      border-radius: 0.5rem;
      background-color: white;
    }

    h2 {
      color: #333;
    }

    .form-label {
      color: #555;
      font-weight: 500;
    }

    .form-control:focus {
      border-color: #667eea;
      box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
    }

    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border: none;
      padding: 0.75rem;
    }

    .btn-primary:hover {
      background: linear-gradient(135deg, #5568d3 0%, #6a3f91 100%);
    }
  `]
})
export class LoginComponent {
  loginRequest: LoginRequest = { sNome: '', sSenha: '' };
  loading = false;
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  login(): void {
    this.loading = true;
    this.errorMessage = '';

    this.authService.login(this.loginRequest).subscribe({
      next: (response) => {
        this.loading = false;
        if (response.bSucesso) {
          this.router.navigate(['/alunos']);
        } else {
          this.errorMessage = response.sMensagem;
        }
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = 'Erro ao conectar com o servidor. Verifique se a API está em execução.';
        console.error(error);
      }
    });
  }
}
