import { describe, it, expect, beforeEach, vi } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { UsuariosService } from './usuarios.service';
import { UsuariosStore } from './usuarios.store';
import { Usuario } from './usuario.model';

describe('UsuariosStore', () => {
  let store: UsuariosStore;
  let serviceMock: { listar: ReturnType<typeof vi.fn>; criar: ReturnType<typeof vi.fn>; atualizar: ReturnType<typeof vi.fn>; excluir: ReturnType<typeof vi.fn>; buscarPorId: ReturnType<typeof vi.fn> };

  const usuarios: Usuario[] = [
    { id: 1, nome: 'Ana Silva', email: 'ana@a.com', cpf: '111', telefone: '11999', tipoTelefone: 'celular' },
    { id: 2, nome: 'Bruno', email: 'bruno@b.com', cpf: '222', telefone: '11888', tipoTelefone: 'fixo' },
    { id: 3, nome: 'Carla', email: 'carla@c.com', cpf: '333', telefone: '11777', tipoTelefone: 'celular' },
    { id: 4, nome: 'Diego', email: 'diego@d.com', cpf: '444', telefone: '11666', tipoTelefone: 'celular' },
    { id: 5, nome: 'Elena', email: 'elena@e.com', cpf: '555', telefone: '11555', tipoTelefone: 'fixo' },
    { id: 6, nome: 'Fábio', email: 'fabio@f.com', cpf: '666', telefone: '11444', tipoTelefone: 'celular' },
  ];

  beforeEach(() => {
    TestBed.resetTestingModule();

    serviceMock = {
      listar: vi.fn().mockReturnValue(of(usuarios)),
      criar: vi.fn(),
      atualizar: vi.fn(),
      excluir: vi.fn(),
      buscarPorId: vi.fn(),
    };

    TestBed.configureTestingModule({
      providers: [
        UsuariosStore,
        { provide: UsuariosService, useValue: serviceMock },
      ],
    });

    store = TestBed.inject(UsuariosStore);
  });

  describe('estado inicial', () => {
    it('inicia com lista vazia', () => {
      expect(store.usuarios()).toEqual([]);
      expect(store.loading()).toBe(false);
      expect(store.erro()).toBeNull();
      expect(store.termoBusca()).toBe('');
      expect(store.paginaAtual()).toBe(1);
    });
  });

  describe('carregar()', () => {
    it('preenche usuarios após sucesso', () => {
      store.carregar();
      expect(serviceMock.listar).toHaveBeenCalled();
      expect(store.usuarios()).toEqual(usuarios);
      expect(store.loading()).toBe(false);
      expect(store.erro()).toBeNull();
    });

    it('seta erro quando service falha', () => {
      serviceMock.listar.mockReturnValue(
        throwError(() => new Error('Falha de rede'))
      );

      store.carregar();
      expect(store.erro()).toBe('Falha de rede');
      expect(store.usuarios()).toEqual([]);
      expect(store.loading()).toBe(false);
    });
  });

  describe('filtrar()', () => {
    beforeEach(() => store.carregar());

    it('filtra por nome (case-insensitive)', () => {
      store.filtrar('ana');
      expect(store.usuariosFiltrados()).toHaveLength(1);
      expect(store.usuariosFiltrados()[0].nome).toBe('Ana Silva');
    });

    it('filtro vazio retorna todos', () => {
      store.filtrar('');
      expect(store.usuariosFiltrados()).toHaveLength(6);
    });

    it('reseta página para 1 ao filtrar', () => {
      store.mudarPagina(2);
      expect(store.paginaAtual()).toBe(2);
      store.filtrar('a');
      expect(store.paginaAtual()).toBe(1);
    });
  });

  describe('paginação', () => {
    beforeEach(() => store.carregar());

    it('calcula totalPaginas corretamente baseado no tamanho da página', () => {
      const total = usuarios.length;
      const tamanho = store.tamanhoPagina();
      const esperado = Math.ceil(total / tamanho);
      expect(store.totalPaginas()).toBe(esperado);
    });

    it('página 1 retorna até tamanhoPagina itens', () => {
      const tamanho = store.tamanhoPagina();
      const tamanhoEsperado = Math.min(tamanho, usuarios.length);
      expect(store.usuariosPaginados()).toHaveLength(tamanhoEsperado);
    });

    it('última página retorna o resto dos itens', () => {
      const tamanho = store.tamanhoPagina();
      const totalPaginas = store.totalPaginas();
      const restoUltimaPagina =
        usuarios.length - tamanho * (totalPaginas - 1);

      store.mudarPagina(totalPaginas);
      expect(store.usuariosPaginados()).toHaveLength(restoUltimaPagina);
    });

    it('página fora do limite (acima do total) é fixada na última página válida', () => {
      const totalPaginas = store.totalPaginas();
      store.mudarPagina(999);
      expect(store.paginaAtual()).toBe(totalPaginas);
    });

    it('página fora do limite (abaixo de 1) é fixada em 1', () => {
      store.mudarPagina(-5);
      expect(store.paginaAtual()).toBe(1);
    });

    it('navega entre páginas mantendo total de itens consistente', () => {
      const totalPaginas = store.totalPaginas();
      let somaItens = 0;

      for (let p = 1; p <= totalPaginas; p++) {
        store.mudarPagina(p);
        somaItens += store.usuariosPaginados().length;
      }

      expect(somaItens).toBe(usuarios.length);
    });
  });

  describe('criar()', () => {
    beforeEach(() => store.carregar());

    it('adiciona novo usuário à lista', () => {
      const novo: Usuario = {
        id: 99,
        nome: 'Novo',
        email: 'novo@n.com',
        cpf: '999',
        telefone: '11000',
        tipoTelefone: 'celular',
      };
      serviceMock.criar.mockReturnValue(of(novo));

      store.criar({
        nome: novo.nome,
        email: novo.email,
        cpf: novo.cpf,
        telefone: novo.telefone,
        tipoTelefone: novo.tipoTelefone,
      });

      expect(store.usuarios()).toHaveLength(7);
      expect(store.usuarios().find((u) => u.id === 99)).toBeDefined();
    });
  });

  describe('atualizar()', () => {
    beforeEach(() => store.carregar());

    it('substitui o usuário com id correspondente', () => {
      const atualizado: Usuario = {
        id: 1,
        nome: 'Ana Atualizada',
        email: 'ana@a.com',
        cpf: '111',
        telefone: '11999',
        tipoTelefone: 'celular',
      };
      serviceMock.atualizar.mockReturnValue(of(atualizado));

      store.atualizar(1, {
        nome: atualizado.nome,
        email: atualizado.email,
        cpf: atualizado.cpf,
        telefone: atualizado.telefone,
        tipoTelefone: atualizado.tipoTelefone,
      });

      const ana = store.usuarios().find((u) => u.id === 1);
      expect(ana?.nome).toBe('Ana Atualizada');
    });
  });

  describe('excluir()', () => {
    beforeEach(() => store.carregar());

    it('remove o usuário com id correspondente', () => {
      serviceMock.excluir.mockReturnValue(of(undefined));

      store.excluir(1);
      expect(store.usuarios()).toHaveLength(5);
      expect(store.usuarios().find((u) => u.id === 1)).toBeUndefined();
    });
  });

  describe('tratamento de erros (catchError)', () => {
    beforeEach(() => store.carregar());

    it('seta erro quando criar() falha', () => {
      serviceMock.criar.mockReturnValue(
        throwError(() => new Error('Falha ao criar'))
      );

      store.criar({
        nome: 'Novo',
        email: 'novo@n.com',
        cpf: '999',
        telefone: '11000',
        tipoTelefone: 'celular',
      });

      expect(store.erro()).toBe('Falha ao criar');
      expect(store.loading()).toBe(false);
    });

    it('seta erro quando atualizar() falha', () => {
      serviceMock.atualizar.mockReturnValue(
        throwError(() => new Error('Falha ao atualizar'))
      );

      store.atualizar(1, {
        nome: 'X',
        email: 'x@x.com',
        cpf: '111',
        telefone: '11999',
        tipoTelefone: 'celular',
      });

      expect(store.erro()).toBe('Falha ao atualizar');
      expect(store.loading()).toBe(false);
    });

    it('seta erro quando excluir() falha', () => {
      serviceMock.excluir.mockReturnValue(
        throwError(() => new Error('Falha ao excluir'))
      );

      store.excluir(1);

      expect(store.erro()).toBe('Falha ao excluir');
      expect(store.loading()).toBe(false);
    });
  });
});
