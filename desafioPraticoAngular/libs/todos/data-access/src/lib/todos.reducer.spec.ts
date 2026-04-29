import { describe, it, expect } from 'vitest';
import { TodosActions } from './todos.actions';
import { Todo } from './todo.model';
import { initialState, todosReducer, TodosState } from './todos.reducer';

describe('todosReducer', () => {
  const todoMock1: Todo = { id: 1, titulo: 'Tarefa 1', completo: false };
  const todoMock2: Todo = { id: 2, titulo: 'Tarefa 2', completo: true };
  const todoMock3: Todo = { id: 3, titulo: 'Tarefa 3', completo: false };

  describe('estado inicial', () => {
    it('deve retornar initialState quando recebe action desconhecida', () => {
      const state = todosReducer(undefined, { type: 'UNKNOWN' } as never);
      expect(state).toEqual(initialState);
    });

    it('initialState tem todos vazio, loading false e erro null', () => {
      expect(initialState).toEqual({
        todos: [],
        loading: false,
        erro: null,
      });
    });
  });

  describe('loadTodos', () => {
    it('deve marcar loading como true e limpar erro', () => {
      const stateAnterior: TodosState = {
        todos: [],
        loading: false,
        erro: 'erro anterior',
      };
      const state = todosReducer(stateAnterior, TodosActions.loadTodos());
      expect(state.loading).toBe(true);
      expect(state.erro).toBeNull();
    });

    it('preserva os todos atuais durante o loading', () => {
      const stateAnterior: TodosState = {
        todos: [todoMock1],
        loading: false,
        erro: null,
      };
      const state = todosReducer(stateAnterior, TodosActions.loadTodos());
      expect(state.todos).toEqual([todoMock1]);
    });
  });

  describe('loadTodosSuccess', () => {
    it('preenche a lista de todos e finaliza loading', () => {
      const todos = [todoMock1, todoMock2];
      const state = todosReducer(
        initialState,
        TodosActions.loadTodosSuccess({ todos })
      );
      expect(state.todos).toEqual(todos);
      expect(state.loading).toBe(false);
      expect(state.erro).toBeNull();
    });

    it('substitui a lista anterior pelos novos todos', () => {
      const stateAnterior: TodosState = {
        todos: [todoMock1],
        loading: true,
        erro: null,
      };
      const state = todosReducer(
        stateAnterior,
        TodosActions.loadTodosSuccess({ todos: [todoMock2, todoMock3] })
      );
      expect(state.todos).toEqual([todoMock2, todoMock3]);
    });
  });

  describe('loadTodosError', () => {
    it('zera os todos, finaliza loading e seta a mensagem de erro', () => {
      const stateAnterior: TodosState = {
        todos: [todoMock1],
        loading: true,
        erro: null,
      };
      const state = todosReducer(
        stateAnterior,
        TodosActions.loadTodosError({ erro: 'Falha de rede' })
      );
      expect(state.todos).toEqual([]);
      expect(state.loading).toBe(false);
      expect(state.erro).toBe('Falha de rede');
    });
  });

  describe('toggleTodoComplete', () => {
    it('inverte o status de completo do todo correspondente', () => {
      const stateAnterior: TodosState = {
        todos: [todoMock1, todoMock2],
        loading: false,
        erro: null,
      };
      const state = todosReducer(
        stateAnterior,
        TodosActions.toggleTodoComplete({ id: 1 })
      );
      expect(state.todos[0]).toEqual({ ...todoMock1, completo: true });
      expect(state.todos[1]).toEqual(todoMock2); // não alterado
    });

    it('inverte de true para false', () => {
      const stateAnterior: TodosState = {
        todos: [todoMock2],
        loading: false,
        erro: null,
      };
      const state = todosReducer(
        stateAnterior,
        TodosActions.toggleTodoComplete({ id: 2 })
      );
      expect(state.todos[0]).toEqual({ ...todoMock2, completo: false });
    });

    it('não modifica nada se o id não existir', () => {
      const stateAnterior: TodosState = {
        todos: [todoMock1, todoMock2],
        loading: false,
        erro: null,
      };
      const state = todosReducer(
        stateAnterior,
        TodosActions.toggleTodoComplete({ id: 999 })
      );
      expect(state.todos).toEqual(stateAnterior.todos);
    });

    it('cria nova referência do array (imutabilidade)', () => {
      const stateAnterior: TodosState = {
        todos: [todoMock1],
        loading: false,
        erro: null,
      };
      const state = todosReducer(
        stateAnterior,
        TodosActions.toggleTodoComplete({ id: 1 })
      );
      expect(state.todos).not.toBe(stateAnterior.todos);
    });
  });
});
