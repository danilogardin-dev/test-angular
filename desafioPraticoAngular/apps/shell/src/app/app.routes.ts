import { Route } from '@angular/router';
import { provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import {
  todosFeature,
  TodosEffects,
} from '@desafio-pratico-angular/todos-data-access';

export const appRoutes: Route[] = [
  {
    path: '',
    redirectTo: 'usuarios',
    pathMatch: 'full',
  },
  {
    path: 'todos',
    providers: [provideState(todosFeature), provideEffects(TodosEffects)],
    loadComponent: () =>
      import('@desafio-pratico-angular/todos-feature').then(
        (m) => m.ListaTodosComponent
      ),
  },
  {
    path: 'usuarios',
    loadComponent: () =>
      import('@desafio-pratico-angular/users-feature-list').then(
        (m) => m.ListaUsuariosComponent
      ),
  },
];
