import { Injectable, computed, inject, signal } from '@angular/core';
import { catchError, of, tap } from 'rxjs';
import { Usuario, UsuarioInput } from './usuario.model';
import { UsuariosService } from './usuarios.service';

@Injectable({ providedIn: 'root' })
export class UsuariosStore {
  private readonly service = inject(UsuariosService);

  // Estado primário (privado e mutável)
  private readonly _usuarios = signal<Usuario[]>([]);
  private readonly _loading = signal(false);
  private readonly _erro = signal<string | null>(null);
  private readonly _termoBusca = signal('');
  private readonly _paginaAtual = signal(1);
  private readonly _tamanhoPagina = signal(3);

  // Exposição readonly — consumidores só leem
  readonly usuarios = this._usuarios.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly erro = this._erro.asReadonly();
  readonly termoBusca = this._termoBusca.asReadonly();
  readonly paginaAtual = this._paginaAtual.asReadonly();
  readonly tamanhoPagina = this._tamanhoPagina.asReadonly();

  // Derivações reativas
  readonly usuariosFiltrados = computed(() => {
    const termo = this._termoBusca().toLowerCase().trim();
    if (!termo) return this._usuarios();
    return this._usuarios().filter((u) =>
      u.nome.toLowerCase().includes(termo)
    );
  });

  readonly totalFiltrados = computed(() => this.usuariosFiltrados().length);

  readonly totalPaginas = computed(() =>
    Math.max(1, Math.ceil(this.totalFiltrados() / this._tamanhoPagina()))
  );

  readonly usuariosPaginados = computed(() => {
    const inicio = (this._paginaAtual() - 1) * this._tamanhoPagina();
    return this.usuariosFiltrados().slice(inicio, inicio + this._tamanhoPagina());
  });

  // Ações
  carregar(): void {
    this._loading.set(true);
    this._erro.set(null);

    this.service
      .listar()
      .pipe(
        tap((usuarios) => {
          this._usuarios.set(usuarios);
          this._loading.set(false);
        }),
        catchError((err) => {
          this._erro.set(err.message ?? 'Erro ao carregar usuários.');
          this._loading.set(false);
          this._usuarios.set([]);
          return of([]);
        })
      )
      .subscribe();
  }

  filtrar(termo: string): void {
    this._termoBusca.set(termo);
    this._paginaAtual.set(1); // volta para página 1 ao filtrar
  }

  mudarPagina(pagina: number): void {
    const limite = this.totalPaginas();
    const novaPagina = Math.min(Math.max(1, pagina), limite);
    this._paginaAtual.set(novaPagina);
  }

  criar(usuario: UsuarioInput): void {
    this._loading.set(true);
    this.service
      .criar(usuario)
      .pipe(
        tap((novo) => {
          this._usuarios.update((atuais) => [...atuais, novo]);
          this._loading.set(false);
        }),
        catchError((err) => {
          this._erro.set(err.message ?? 'Erro ao criar usuário.');
          this._loading.set(false);
          return of(null);
        })
      )
      .subscribe();
  }

  atualizar(id: number, usuario: UsuarioInput): void {
    this._loading.set(true);
    this.service
      .atualizar(id, usuario)
      .pipe(
        tap((atualizado) => {
          this._usuarios.update((atuais) =>
            atuais.map((u) => (u.id === id ? atualizado : u))
          );
          this._loading.set(false);
        }),
        catchError((err) => {
          this._erro.set(err.message ?? 'Erro ao atualizar usuário.');
          this._loading.set(false);
          return of(null);
        })
      )
      .subscribe();
  }

  excluir(id: number): void {
    this._loading.set(true);
    this.service
      .excluir(id)
      .pipe(
        tap(() => {
          this._usuarios.update((atuais) => atuais.filter((u) => u.id !== id));
          this._loading.set(false);
          // Se excluiu o último da página, volta uma
          if (this.usuariosPaginados().length === 0 && this._paginaAtual() > 1) {
            this._paginaAtual.update((p) => p - 1);
          }
        }),
        catchError((err) => {
          this._erro.set(err.message ?? 'Erro ao excluir usuário.');
          this._loading.set(false);
          return of(null);
        })
      )
      .subscribe();
  }
}
