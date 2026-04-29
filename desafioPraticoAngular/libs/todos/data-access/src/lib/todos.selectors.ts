import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TodosState, initialState } from './todos.reducer';

// Selector defensivo: se a feature ainda não foi registrada, devolve initialState
const selectTodosState = createFeatureSelector<TodosState>('todos');

const selectSafeTodosState = createSelector(
  selectTodosState,
  (state) => state ?? initialState
);

export const selectAllTodos = createSelector(
  selectSafeTodosState,
  (state) => state.todos
);

export const selectLoading = createSelector(
  selectSafeTodosState,
  (state) => state.loading
);

export const selectErro = createSelector(
  selectSafeTodosState,
  (state) => state.erro
);

export const selectPendingTodos = createSelector(
  selectAllTodos,
  (todos) => todos.filter((todo) => !todo.completo)
);

export const selectCompletedTodos = createSelector(
  selectAllTodos,
  (todos) => todos.filter((todo) => todo.completo)
);

export const selectTodosCount = createSelector(
  selectAllTodos,
  (todos) => ({
    total: todos.length,
    pendentes: todos.filter((t) => !t.completo).length,
    concluidas: todos.filter((t) => t.completo).length,
  })
);
