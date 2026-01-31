import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AlunoService } from '../../../core/services/aluno.service';
import { EscolaService } from '../../../core/services/escola.service';
import { Aluno } from '../../../core/models/aluno.model';
import { Escola } from '../../../core/models/escola.model';

@Component({
  selector: 'app-alunos-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div>
      <h1 class="page-title">Alunos</h1>

      <!-- Search and Add Section -->
      <div class="search-section">
        <div class="row">
          <div class="col-md-6">
            <input 
              type="text" 
              class="form-control" 
              placeholder="Buscar por nome ou CPF..."
              [(ngModel)]="searchTerm"
              (input)="onSearch()">
          </div>
          <div class="col-md-6 text-end">
            <button class="btn btn-primary btn-custom" (click)="openAddModal()">
              + Adicionar Aluno
            </button>
          </div>
        </div>
      </div>

      <!-- Alert Messages -->
      <div *ngIf="successMessage" class="alert alert-success alert-dismissible" role="alert">
        {{ successMessage }}
        <button type="button" class="btn-close" (click)="clearMessages()"></button>
      </div>

      <!-- Table -->
      <div class="card">
        <div class="table-responsive">
          <table class="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>CPF</th>
                <th>Data de Nascimento</th>
                <th>Celular</th>
                <th>Escola</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let aluno of alunos">
                <td>{{ aluno.iCodAluno }}</td>
                <td>{{ aluno.sNome }}</td>
                <td>{{ aluno.sCPF }}</td>
                <td>{{ aluno.dNascimento | date: 'dd/MM/yyyy' }}</td>
                <td>{{ aluno.sCelular }}</td>
                <td>{{ getEscolaNome(aluno.iCodEscola) }}</td>
                <td>
                  <button class="btn btn-sm btn-warning btn-action" (click)="openEditModal(aluno)">
                    Editar
                  </button>
                  <button class="btn btn-sm btn-danger btn-action" (click)="delete(aluno.iCodAluno)">
                    Deletar
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Modal -->
      <div class="modal fade" [class.show]="showModal" [style.display]="showModal ? 'block' : 'none'" tabindex="-1">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">{{ editingAluno ? 'Editar Aluno' : 'Adicionar Aluno' }}</h5>
              <button type="button" class="btn-close" (click)="closeModal()"></button>
            </div>
            <div class="modal-body">
              <form #alunoForm="ngForm">
                <div class="mb-3">
                  <label for="nome" class="form-label">Nome</label>
                  <input 
                    type="text" 
                    class="form-control" 
                    id="nome"
                    [(ngModel)]="formData.sNome"
                    name="nome"
                    required>
                </div>

                <div class="mb-3">
                  <label for="cpf" class="form-label">CPF</label>
                  <input 
                    type="text" 
                    class="form-control" 
                    id="cpf"
                    [(ngModel)]="formData.sCPF"
                    name="cpf"
                    [value]="formData.sCPF"
                    (input)="formatCPF($event)"
                    placeholder="123.456.789-00"
                    required>
                </div>

                <div class="mb-3">
                  <label for="nascimento" class="form-label">Data de Nascimento</label>
                  <input 
                    type="date" 
                    class="form-control" 
                    id="nascimento"
                    [(ngModel)]="formData.dNascimento"
                    name="nascimento"
                    required>
                </div>

                <div class="mb-3">
                  <label for="endereco" class="form-label">Endereço</label>
                  <input 
                    type="text" 
                    class="form-control" 
                    id="endereco"
                    [(ngModel)]="formData.sEndereco"
                    name="endereco"
                    required>
                </div>

                <div class="mb-3">
                  <label for="celular" class="form-label">Celular</label>
                  <input 
                    type="text" 
                    class="form-control" 
                    id="celular"
                    [(ngModel)]="formData.sCelular"
                    name="celular"
                    [value]="formData.sCelular"
                    (input)="formatCelular($event)"
                    placeholder="(11) 98765-4321"
                    required>
                </div>

                <div class="mb-3">
                  <label for="escola" class="form-label">Escola</label>
                  <select 
                    class="form-select" 
                    id="escola"
                    [(ngModel)]="formData.iCodEscola"
                    name="escola"
                    required>
                    <option value="">Selecione uma escola</option>
                    <option *ngFor="let escola of escolas" [value]="escola.iCodEscola">
                      {{ escola.sDescricao }}
                    </option>
                  </select>
                </div>
              </form>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" (click)="closeModal()">Cancelar</button>
              <button type="button" class="btn btn-primary" (click)="save()">Salvar</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Backdrop -->
      <div class="modal-backdrop fade" [class.show]="showModal" *ngIf="showModal"></div>
    </div>
  `,
  styles: [`
    .modal.show {
      display: block !important;
    }
  `]
})
export class AlunosListComponent implements OnInit {
  alunos: Aluno[] = [];
  escolas: Escola[] = [];
  showModal = false;
  editingAluno: Aluno | null = null;
  searchTerm = '';
  successMessage = '';

  formData: Aluno = {
    iCodAluno: 0,
    sNome: '',
    dNascimento: '',
    sCPF: '',
    sEndereco: '',
    sCelular: '',
    iCodEscola: 0
  };

  constructor(
    private alunoService: AlunoService,
    private escolaService: EscolaService
  ) {}

  ngOnInit(): void {
    this.loadAlunos();
    this.loadEscolas();
  }

  loadAlunos(): void {
    this.alunoService.getAll().subscribe({
      next: (data) => {
        this.alunos = data;
      },
      error: (error) => {
        console.error('Erro ao carregar alunos', error);
      }
    });
  }

  loadEscolas(): void {
    this.escolaService.getAll().subscribe({
      next: (data) => {
        this.escolas = data;
      },
      error: (error) => {
        console.error('Erro ao carregar escolas', error);
      }
    });
  }

  onSearch(): void {
    if (this.searchTerm.trim() === '') {
      this.loadAlunos();
    } else {
      this.alunoService.search(this.searchTerm).subscribe({
        next: (data) => {
          this.alunos = data;
        },
        error: (error) => {
          console.error('Erro ao buscar alunos', error);
        }
      });
    }
  }

  getEscolaNome(id: number): string {
    const escola = this.escolas.find(e => e.iCodEscola === id);
    return escola ? escola.sDescricao : 'Não definida';
  }

  openAddModal(): void {
    this.editingAluno = null;
    this.resetForm();
    this.showModal = true;
  }

  openEditModal(aluno: Aluno): void {
    this.editingAluno = aluno;
    this.formData = { ...aluno };
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.resetForm();
  }

  resetForm(): void {
    this.formData = {
      iCodAluno: 0,
      sNome: '',
      dNascimento: '',
      sCPF: '',
      sEndereco: '',
      sCelular: '',
      iCodEscola: 0
    };
  }

  save(): void {
    if (this.editingAluno) {
      this.alunoService.update(this.editingAluno.iCodAluno, this.formData).subscribe({
        next: () => {
          this.successMessage = 'Aluno atualizado com sucesso!';
          this.closeModal();
          this.loadAlunos();
        },
        error: (error) => {
          console.error('Erro ao atualizar aluno', error);
        }
      });
    } else {
      this.alunoService.create(this.formData).subscribe({
        next: () => {
          this.successMessage = 'Aluno criado com sucesso!';
          this.closeModal();
          this.loadAlunos();
        },
        error: (error) => {
          console.error('Erro ao criar aluno', error);
        }
      });
    }
  }

  delete(id: number): void {
    if (confirm('Tem certeza que deseja deletar este aluno?')) {
      this.alunoService.delete(id).subscribe({
        next: () => {
          this.successMessage = 'Aluno deletado com sucesso!';
          this.loadAlunos();
        },
        error: (error) => {
          console.error('Erro ao deletar aluno', error);
        }
      });
    }
  }

  formatCPF(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, '');
    
    if (value.length > 11) {
      value = value.substring(0, 11);
    }
    
    if (value.length > 9) {
      value = value.substring(0, 3) + '.' + value.substring(3, 6) + '.' + value.substring(6, 9) + '-' + value.substring(9, 11);
    } else if (value.length > 6) {
      value = value.substring(0, 3) + '.' + value.substring(3, 6) + '.' + value.substring(6);
    } else if (value.length > 3) {
      value = value.substring(0, 3) + '.' + value.substring(3);
    }
    
    this.formData.sCPF = value;
    input.value = value;
  }

  formatCelular(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, '');
    
    if (value.length > 11) {
      value = value.substring(0, 11);
    }
    
    if (value.length > 7) {
      value = '(' + value.substring(0, 2) + ') ' + value.substring(2, 7) + '-' + value.substring(7);
    } else if (value.length > 2) {
      value = '(' + value.substring(0, 2) + ') ' + value.substring(2);
    } else if (value.length > 0) {
      value = '(' + value;
    }
    
    this.formData.sCelular = value;
    input.value = value;
  }

  clearMessages(): void {
    this.successMessage = '';
  }
}
