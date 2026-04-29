import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { Actions } from '@ngrx/effects';
import { Subject, firstValueFrom, of } from 'rxjs';
import { take, toArray } from 'rxjs/operators';
import { Todo } from './todo.model';
import { TodosActions } from './todos.actions';
import { TodosEffects } from './todos.effects';

describe('TodosEffects', () => {
  let actions$: Subject<unknown>;
  let effects: TodosEffects;
  let httpController: HttpTestingController;

  beforeEach(() => {
    actions$ = new Subject<unknown>();

    TestBed.configureTestingModule({
      providers: [
        TodosEffects,
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: Actions, useValue: actions$.asObservable() },
      ],
    });

    effects = TestBed.inject(TodosEffects);
    httpController = TestBed.inject(HttpTestingController);
  });

  describe('loadTodos$', () => {
    it('despacha loadTodosSuccess quando a API retorna a lista', async () => {
      const todosMock: Todo[] = [
        { id: 1, titulo: 'Tarefa 1', completo: false },
        { id: 2, titulo: 'Tarefa 2', completo: true },
      ];

      const resultPromise = firstValueFrom(effects.loadTodos$.pipe(take(1)));

      // dispara a action source
      actions$.next(TodosActions.loadTodos());

      // intercepta a chamada HTTP e responde
      const req = httpController.expectOne('http://localhost:3000/todos');
      expect(req.request.method).toBe('GET');
      req.flush(todosMock);

      const action = await resultPromise;
      expect(action).toEqual(TodosActions.loadTodosSuccess({ todos: todosMock }));

      httpController.verify();
    });

    it('despacha loadTodosError quando a API falha', async () => {
      const resultPromise = firstValueFrom(effects.loadTodos$.pipe(take(1)));

      actions$.next(TodosActions.loadTodos());

      const req = httpController.expectOne('http://localhost:3000/todos');
      req.flush('Server error', { status: 500, statusText: 'Internal Server Error' });

      const action = await resultPromise;
      expect(action.type).toBe(TodosActions.loadTodosError.type);
      expect((action as ReturnType<typeof TodosActions.loadTodosError>).erro)
        .toBeTruthy();

      httpController.verify();
    });

    it('não dispara HTTP para actions diferentes de loadTodos', () => {
      effects.loadTodos$.subscribe();

      actions$.next(TodosActions.toggleTodoComplete({ id: 1 }));

      // Nenhuma requisição esperada
      httpController.expectNone('http://localhost:3000/todos');
    });
  });
});
