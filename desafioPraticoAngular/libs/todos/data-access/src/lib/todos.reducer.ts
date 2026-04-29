import { createFeature, createReducer, on } from '@ngrx/store';
import { Todo } from './todo.model';
import { TodosActions } from './todos.actions';

export interface TodosState {
  todos: Todo[];
  loading: boolean;
  erro: string | null;
}

export const initialState: TodosState = {
  todos: [],
  loading: false,
  erro: null,
};

export const todosFeature = createFeature({
  name: 'todos',
  reducer: createReducer(
    initialState,

    on(TodosActions.loadTodos, (state) => ({
      ...state,
      loading: true,
      erro: null,
    })),

    on(TodosActions.loadTodosSuccess, (state, { todos }) => ({
      ...state,
      todos,
      loading: false,
      erro: null,
    })),

    on(TodosActions.loadTodosError, (state, { erro }) => ({
      ...state,
      todos: [],
      loading: false,
      erro,
    })),

    on(TodosActions.toggleTodoComplete, (state, { id }) => ({
      ...state,
      todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, completo: !todo.completo } : todo
      ),
    })),
  ),
});

export const { name: todosFeatureKey, reducer: todosReducer } = todosFeature;
