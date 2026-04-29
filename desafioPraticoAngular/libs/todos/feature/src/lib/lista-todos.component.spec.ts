import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { ListaTodosComponent } from './lista-todos.component';
import { TodosActions } from '@desafio-pratico-angular/todos-data-access';

describe('ListaTodosComponent', () => {
  let fixture: ComponentFixture<ListaTodosComponent>;
  let component: ListaTodosComponent;
  let store: MockStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaTodosComponent, NoopAnimationsModule],
      providers: [
        provideMockStore({
          initialState: {
            todos: { todos: [], loading: false, erro: null },
          },
        }),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaTodosComponent);
    component = fixture.componentInstance;
    store = TestBed.inject(MockStore);
    vi.spyOn(store, 'dispatch');
  });

  it('cria o componente', () => {
    expect(component).toBeTruthy();
  });

  it('despacha loadTodos no ngOnInit', () => {
    component.ngOnInit();
    expect(store.dispatch).toHaveBeenCalledWith(TodosActions.loadTodos());
  });

  it('recarregar() despacha loadTodos', () => {
    component.recarregar();
    expect(store.dispatch).toHaveBeenCalledWith(TodosActions.loadTodos());
  });

  it('toggle(id) despacha toggleTodoComplete com o id', () => {
    component.toggle(42);
    expect(store.dispatch).toHaveBeenCalledWith(
      TodosActions.toggleTodoComplete({ id: 42 })
    );
  });
});
