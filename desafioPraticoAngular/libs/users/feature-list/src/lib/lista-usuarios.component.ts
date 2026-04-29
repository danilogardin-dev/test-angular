import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import {
  Usuario,
  UsuariosStore,
} from '@desafio-pratico-angular/users-data-access';
import { CardUsuarioComponent } from '@desafio-pratico-angular/users-ui';

@Component({
  selector: 'lib-lista-usuarios',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatToolbarModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatPaginatorModule,
    CardUsuarioComponent,
  ],
  templateUrl: './lista-usuarios.component.html',
  styleUrl: './lista-usuarios.component.scss',
})
export class ListaUsuariosComponent implements OnInit {
  private readonly store = inject(UsuariosStore);
  private readonly dialog = inject(MatDialog);

  readonly buscaControl = new FormControl<string>('', { nonNullable: true });

  readonly loading = this.store.loading;
  readonly erro = this.store.erro;
  readonly usuarios = this.store.usuariosPaginados;
  readonly total = this.store.totalFiltrados;
  readonly tamanhoPagina = this.store.tamanhoPagina;
  readonly paginaAtual = this.store.paginaAtual;

  constructor() {
    // takeUntilDestroyed() precisa rodar em injection context (constructor)
    this.buscaControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntilDestroyed()
      )
      .subscribe((termo) => this.store.filtrar(termo ?? ''));
  }

  ngOnInit(): void {
    this.store.carregar();
  }

  abrirCadastro(): void {
    this.abrirModal();
  }

  onEditarUsuario(usuario: Usuario): void {
    this.abrirModal(usuario);
  }

  onMudarPagina(event: PageEvent): void {
    this.store.mudarPagina(event.pageIndex + 1);
  }

  recarregar(): void {
    this.store.carregar();
  }

  private async abrirModal(usuario?: Usuario): Promise<void> {
    // Lazy load do modal — só baixa o chunk quando necessário
    const { ModalUsuarioComponent } = await import(
      '@desafio-pratico-angular/users-feature-modal'
      );

    this.dialog
      .open(ModalUsuarioComponent, {
        width: '980px',
        maxWidth: '95vw',
        panelClass: 'modal-usuario-panel',
        data: usuario ? { usuario } : null,
        disableClose: false,
      })
      .afterClosed()
      .subscribe();
  }
}
