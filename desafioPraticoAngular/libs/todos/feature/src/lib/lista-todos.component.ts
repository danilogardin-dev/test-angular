import { Component, OnInit, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import {
  TodosActions,
  selectAllTodos,
  selectLoading,
  selectErro,
  selectTodosCount,
} from '@desafio-pratico-angular/todos-data-access';

@Component({
  selector: 'lib-lista-todos',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    MatCardModule,
    MatCheckboxModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
  ],
  templateUrl: './lista-todos.component.html',
  styleUrl: './lista-todos.component.scss',
})
export class ListaTodosComponent implements OnInit {
  private readonly store = inject(Store);

  readonly todos$ = this.store.select(selectAllTodos);
  readonly loading$ = this.store.select(selectLoading);
  readonly erro$ = this.store.select(selectErro);
  readonly count$ = this.store.select(selectTodosCount);

  ngOnInit(): void {
    this.recarregar();
  }

  recarregar(): void {
    this.store.dispatch(TodosActions.loadTodos());
  }

  toggle(id: number): void {
    this.store.dispatch(TodosActions.toggleTodoComplete({ id }));
  }
}
