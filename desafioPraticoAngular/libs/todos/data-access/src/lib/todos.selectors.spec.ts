import { describe, it, expect } from 'vitest';
import { Todo } from './todo.model';
import { TodosState } from './todos.reducer';
import {
  selectAllTodos,
  selectLoading,
  selectErro,
  selectPendingTodos,
  selectCompletedTodos,
  selectTodosCount,
} from './todos.selectors';

describe('todos.selectors', () => {
  const todoPendente1: Todo = { id: 1, titulo: 'Pendente 1', completo: false };
  const todoPendente2: Todo = { id: 2, titulo: 'Pendente 2', completo: false };
  const todoConcluido: Todo = { id: 3, titulo: 'Concluído', completo: true };

  const stateBase = {
    todos: {
      todos: [todoPendente1, todoConcluido, todoPendente2],
      loading: false,
      erro: null,
    } as TodosState,
  };

  describe('selectAllTodos', () => {
    it('retorna a lista completa de todos', () => {
      const result = selectAllTodos(stateBase);
      expect(result).toEqual([todoPendente1, todoConcluido, todoPendente2]);
    });

    it('retorna lista vazia quando state ausente (fallback)', () => {
      const result = selectAllTodos({} as never);
      expect(result).toEqual([]);
    });
  });

  describe('selectLoading', () => {
    it('retorna o loading do state', () => {
      const stateLoading = {
        todos: { ...stateBase.todos, loading: true },
      };
      expect(selectLoading(stateLoading)).toBe(true);
    });

    it('retorna false quando state ausente (fallback)', () => {
      expect(selectLoading({} as never)).toBe(false);
    });
  });

  describe('selectErro', () => {
    it('retorna a mensagem de erro do state', () => {
      const stateErro = {
        todos: { ...stateBase.todos, erro: 'Falha' },
      };
      expect(selectErro(stateErro)).toBe('Falha');
    });

    it('retorna null quando state ausente (fallback)', () => {
      expect(selectErro({} as never)).toBeNull();
    });
  });

  describe('selectPendingTodos', () => {
    it('retorna apenas os todos não concluídos', () => {
      const result = selectPendingTodos(stateBase);
      expect(result).toEqual([todoPendente1, todoPendente2]);
    });

    it('retorna lista vazia quando todos estão concluídos', () => {
      const stateAllConcluido = {
        todos: {
          ...stateBase.todos,
          todos: [todoConcluido],
        },
      };
      expect(selectPendingTodos(stateAllConcluido)).toEqual([]);
    });
  });

  describe('selectCompletedTodos', () => {
    it('retorna apenas os todos concluídos', () => {
      const result = selectCompletedTodos(stateBase);
      expect(result).toEqual([todoConcluido]);
    });
  });

  describe('selectTodosCount', () => {
    it('retorna contagem total, pendentes e concluídas', () => {
      const result = selectTodosCount(stateBase);
      expect(result).toEqual({
        total: 3,
        pendentes: 2,
        concluidas: 1,
      });
    });

    it('retorna zeros quando lista vazia', () => {
      const stateVazio = {
        todos: { ...stateBase.todos, todos: [] },
      };
      expect(selectTodosCount(stateVazio)).toEqual({
        total: 0,
        pendentes: 0,
        concluidas: 0,
      });
    });
  });
});
