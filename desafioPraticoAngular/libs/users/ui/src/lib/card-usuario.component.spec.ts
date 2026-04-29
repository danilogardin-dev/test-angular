import { describe, it, expect, beforeEach } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { CardUsuarioComponent } from './card-usuario.component';
import { Usuario } from '@desafio-pratico-angular/users-data-access';

describe('CardUsuarioComponent', () => {
  let fixture: ComponentFixture<CardUsuarioComponent>;
  let component: CardUsuarioComponent;

  const usuarioMock: Usuario = {
    id: 1,
    nome: 'Ana Silva',
    email: 'ana@example.com',
    cpf: '12345678901',
    telefone: '11987654321',
    tipoTelefone: 'celular',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardUsuarioComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CardUsuarioComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('usuario', usuarioMock);
    fixture.detectChanges();
  });

  it('cria o componente', () => {
    expect(component).toBeTruthy();
  });

  it('exibe o nome do usuário', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.textContent).toContain('Ana Silva');
  });

  it('exibe o email do usuário', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.textContent).toContain('ana@example.com');
  });

  it('emite evento editar com o usuário ao chamar onEditar()', () => {
    let usuarioEmitido: Usuario | undefined;
    component.editar.subscribe((u) => (usuarioEmitido = u));

    component.onEditar();

    expect(usuarioEmitido).toEqual(usuarioMock);
  });
});
