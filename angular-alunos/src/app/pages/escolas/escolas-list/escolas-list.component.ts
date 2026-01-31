import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EscolaService } from '../../../core/services/escola.service';
import { Escola } from '../../../core/models/escola.model';

@Component({
  selector: 'app-escolas-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div>
      <h1 class="page-title">Escolas</h1>

      <!-- Search and Add Section -->
      <div class="search-section">
        <div class="row">
          <div class="col-md-6">
            <input 
              type="text" 
              class="form-control" 
              placeholder="Buscar por descrição..."
              [(ngModel)]="searchTerm"
              (input)="onSearch()">
          </div>
          <div class="col-md-6 text-end">
            <button class="btn btn-primary btn-custom" (click)="openAddModal()">
              + Adicionar Escola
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
                <th>Descrição</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let escola of escolas">
                <td>{{ escola.iCodEscola }}</td>
                <td>{{ escola.sDescricao }}</td>
                <td>
                  <button class="btn btn-sm btn-warning btn-action" (click)="openEditModal(escola)">
                    Editar
                  </button>
                  <button class="btn btn-sm btn-danger btn-action" (click)="delete(escola.iCodEscola)">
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
              <h5 class="modal-title">{{ editingEscola ? 'Editar Escola' : 'Adicionar Escola' }}</h5>
              <button type="button" class="btn-close" (click)="closeModal()"></button>
            </div>
            <div class="modal-body">
              <form #escolaForm="ngForm">
                <div class="mb-3">
                  <label for="descricao" class="form-label">Descrição</label>
                  <input 
                    type="text" 
                    class="form-control" 
                    id="descricao"
                    [(ngModel)]="formData.sDescricao"
                    name="descricao"
                    required
                    placeholder="Digite a descrição da escola">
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
export class EscolasListComponent implements OnInit {
  escolas: Escola[] = [];
  showModal = false;
  editingEscola: Escola | null = null;
  searchTerm = '';
  successMessage = '';

  formData: Escola = {
    iCodEscola: 0,
    sDescricao: ''
  };

  constructor(private escolaService: EscolaService) {}

  ngOnInit(): void {
    this.loadEscolas();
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
      this.loadEscolas();
    } else {
      this.escolaService.search(this.searchTerm).subscribe({
        next: (data) => {
          this.escolas = data;
        },
        error: (error) => {
          console.error('Erro ao buscar escolas', error);
        }
      });
    }
  }

  openAddModal(): void { 
    this.editingEscola = null;
    this.resetForm();
    this.showModal = true;
  }

  openEditModal(escola: Escola): void {
    this.editingEscola = escola;
    this.formData = { ...escola };
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.resetForm();
  }

  resetForm(): void {
    this.formData = {
      iCodEscola: 0,
      sDescricao: ''
    };
  }

  save(): void { 
    if (this.editingEscola) {
      this.escolaService.update(this.editingEscola.iCodEscola, this.formData).subscribe({
        next: () => {
          this.successMessage = 'Escola atualizada com sucesso!';
          this.closeModal();
          this.loadEscolas();
        },
        error: (error) => {
          console.error('Erro ao atualizar escola', error);
        }
      });
    } else {
      this.escolaService.create(this.formData).subscribe({
        next: () => {
          this.successMessage = 'Escola criada com sucesso!';
          this.closeModal();
          this.loadEscolas();
        },
        error: (error) => {
          console.error('Erro ao criar escola', error);
        }
      });
    }
  }

  delete(id: number): void {
    if (confirm('Tem certeza que deseja deletar esta escola?')) {
      this.escolaService.delete(id).subscribe({
        next: () => {
          this.successMessage = 'Escola deletada com sucesso!';
          this.loadEscolas();
        },
        error: (error) => {
          console.error('Erro ao deletar escola', error);
        }
      });
    }
  }

  clearMessages(): void {
    this.successMessage = '';
  }
}
