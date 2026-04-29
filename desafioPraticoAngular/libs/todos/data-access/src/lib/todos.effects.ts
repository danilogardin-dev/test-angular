import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { Todo } from './todo.model';
import { TodosActions } from './todos.actions';

@Injectable()
export class TodosEffects {
  private readonly actions$ = inject(Actions);
  private readonly http = inject(HttpClient);

  loadTodos$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TodosActions.loadTodos),
      switchMap(() =>
        this.http.get<Todo[]>('http://localhost:3000/todos').pipe(
          map((todos) => TodosActions.loadTodosSuccess({ todos })),
          catchError((err) =>
            of(
              TodosActions.loadTodosError({
                erro: err.message ?? 'Erro ao carregar tarefas.',
              })
            )
          )
        )
      )
    )
  );
}
