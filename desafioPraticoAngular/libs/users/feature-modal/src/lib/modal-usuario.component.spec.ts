import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ModalUsuarioComponent } from './modal-usuario.component';
import {
  Usuario,
  UsuariosStore,
} from '@desafio-pratico-angular/users-data-access';

describe('ModalUsuarioComponent', () => {
  let fixture: ComponentFixture<ModalUsuarioComponent>;
  let component: ModalUsuarioComponent;

  const dialogRefMock = { close: vi.fn() };
  const storeMock = {
    criar: vi.fn(),
    atualizar: vi.fn(),
  };

  const usuarioMock: Usuario = {
    id: 1,
    nome: 'Ana Silva',
    email: 'ana@example.com',
    cpf: '11144477735',
    telefone: '11987654321',
    tipoTelefone: 'celular',
  };

  describe('modo cadastro (sem dados)', () => {
    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [ModalUsuarioComponent, NoopAnimationsModule],
        providers: [
          { provide: MatDialogRef, useValue: dialogRefMock },
          { provide: MAT_DIALOG_DATA, useValue: null },
          { provide: UsuariosStore, useValue: storeMock },
        ],
      }).compileComponents();

      fixture = TestBed.createComponent(ModalUsuarioComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });

    it('inicia em modo cadastro', () => {
      expect(component.modoEdicao).toBe(false);
    });

    it('form começa inválido', () => {
      expect(component.form.invalid).toBe(true);
    });

    it('form fica válido com dados corretos', () => {
      component.form.setValue({
        email: 'novo@example.com',
        nome: 'Novo Usuario',
        cpf: '11144477735',
        telefone: '11987654321',
        tipoTelefone: 'celular',
      });
      expect(component.form.valid).toBe(true);
    });

    it('salvar() chama store.criar e fecha dialog', () => {
      component.form.setValue({
        email: 'novo@example.com',
        nome: 'Novo Usuario',
        cpf: '11144477735',
        telefone: '11987654321',
        tipoTelefone: 'celular',
      });

      component.salvar();

      expect(storeMock.criar).toHaveBeenCalledWith({
        email: 'novo@example.com',
        nome: 'Novo Usuario',
        cpf: '11144477735',
        telefone: '11987654321',
        tipoTelefone: 'celular',
      });
      expect(dialogRefMock.close).toHaveBeenCalledWith('salvo');
    });

    it('salvar() com form inválido NÃO chama store nem fecha dialog', () => {
      vi.clearAllMocks();
      component.salvar();
      expect(storeMock.criar).not.toHaveBeenCalled();
      expect(dialogRefMock.close).not.toHaveBeenCalled();
    });

    it('cancelar() fecha dialog sem salvar', () => {
      vi.clearAllMocks();
      component.cancelar();
      expect(dialogRefMock.close).toHaveBeenCalledWith();
      expect(storeMock.criar).not.toHaveBeenCalled();
    });
  });

  describe('modo edição (com dados)', () => {
    beforeEach(async () => {
      vi.clearAllMocks();

      await TestBed.configureTestingModule({
        imports: [ModalUsuarioComponent, NoopAnimationsModule],
        providers: [
          { provide: MatDialogRef, useValue: dialogRefMock },
          { provide: MAT_DIALOG_DATA, useValue: { usuario: usuarioMock } },
          { provide: UsuariosStore, useValue: storeMock },
        ],
      }).compileComponents();

      fixture = TestBed.createComponent(ModalUsuarioComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });

    it('inicia em modo edição', () => {
      expect(component.modoEdicao).toBe(true);
    });

    it('preenche o form com os dados do usuário (CPF e telefone formatados)', () => {
      expect(component.form.value).toEqual({
        email: usuarioMock.email,
        nome: usuarioMock.nome,
        cpf: '111.444.777-35',
        telefone: '(11) 98765-4321',
        tipoTelefone: usuarioMock.tipoTelefone,
      });
    });

    it('form começa válido com dados existentes', () => {
      expect(component.form.valid).toBe(true);
    });

    it('salvar() chama store.atualizar com id e novos dados', () => {
      component.form.patchValue({ nome: 'Ana Silva Atualizada' });
      component.salvar();

      expect(storeMock.atualizar).toHaveBeenCalledWith(
        usuarioMock.id,
        expect.objectContaining({ nome: 'Ana Silva Atualizada' })
      );
      expect(dialogRefMock.close).toHaveBeenCalledWith('salvo');
    });
  });

  describe('mensagens de erro', () => {
    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [ModalUsuarioComponent, NoopAnimationsModule],
        providers: [
          { provide: MatDialogRef, useValue: dialogRefMock },
          { provide: MAT_DIALOG_DATA, useValue: null },
          { provide: UsuariosStore, useValue: storeMock },
        ],
      }).compileComponents();

      fixture = TestBed.createComponent(ModalUsuarioComponent);
      component = fixture.componentInstance;
    });

    it('mostra "Campo obrigatório" para campo vazio touched', () => {
      const email = component.form.get('email');
      email?.markAsTouched();
      expect(component.getErroMensagem('email')).toBe('Campo obrigatório.');
    });

    it('mostra "Email inválido" para email mal formatado', () => {
      const email = component.form.get('email');
      email?.setValue('emailruim');
      email?.markAsTouched();
      expect(component.getErroMensagem('email')).toBe('Email inválido.');
    });

    it('mostra "CPF inválido" para CPF com dígitos errados', () => {
      const cpf = component.form.get('cpf');
      cpf?.setValue('12345678901');
      cpf?.markAsTouched();
      expect(component.getErroMensagem('cpf')).toBe('CPF inválido.');
    });

    it('mostra "Telefone inválido" para telefone curto', () => {
      const telefone = component.form.get('telefone');
      telefone?.setValue('12345');
      telefone?.markAsTouched();
      expect(component.getErroMensagem('telefone')).toBe('Telefone inválido.');
    });

    it('retorna null se campo não foi touched', () => {
      expect(component.getErroMensagem('email')).toBeNull();
    });
  });
});
