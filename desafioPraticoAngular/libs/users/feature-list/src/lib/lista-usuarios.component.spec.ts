import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatDialog } from '@angular/material/dialog';
import { ListaUsuariosComponent } from './lista-usuarios.component';
import { UsuariosStore } from '@desafio-pratico-angular/users-data-access';

describe('ListaUsuariosComponent', () => {
  let fixture: ComponentFixture<ListaUsuariosComponent>;
  let component: ListaUsuariosComponent;

  const storeMock = {
    loading: signal(false),
    erro: signal<string | null>(null),
    usuariosPaginados: signal([]),
    totalFiltrados: signal(0),
    tamanhoPagina: signal(5),
    paginaAtual: signal(1),
    carregar: vi.fn(),
    filtrar: vi.fn(),
    mudarPagina: vi.fn(),
  };

  const dialogMock = {
    open: vi.fn(),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaUsuariosComponent, NoopAnimationsModule],
      providers: [
        { provide: UsuariosStore, useValue: storeMock },
        { provide: MatDialog, useValue: dialogMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaUsuariosComponent);
    component = fixture.componentInstance;
  });

  it('cria o componente', () => {
    expect(component).toBeTruthy();
  });

  it('chama store.carregar() no ngOnInit', () => {
    component.ngOnInit();
    expect(storeMock.carregar).toHaveBeenCalled();
  });

  it('chama store.filtrar com debounce ao digitar', async () => {
    component.ngOnInit();
    component.buscaControl.setValue('ana');

    // Aguarda o debounce de 300ms
    await new Promise((resolve) => setTimeout(resolve, 350));

    expect(storeMock.filtrar).toHaveBeenCalledWith('ana');
  });

  it('chama store.mudarPagina quando paginação muda', () => {
    component.onMudarPagina({ pageIndex: 2, pageSize: 5, length: 20 });
    expect(storeMock.mudarPagina).toHaveBeenCalledWith(3); // 0-based -> 1-based
  });
});
