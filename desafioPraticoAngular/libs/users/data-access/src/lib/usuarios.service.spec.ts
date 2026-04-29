import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { UsuariosService } from './usuarios.service';
import { Usuario, UsuarioInput } from './usuario.model';

describe('UsuariosService', () => {
  let service: UsuariosService;
  let httpController: HttpTestingController;

  const usuarioMock: Usuario = {
    id: 1,
    nome: 'Ana Silva',
    email: 'ana@example.com',
    cpf: '12345678901',
    telefone: '11987654321',
    tipoTelefone: 'celular',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        UsuariosService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });

    service = TestBed.inject(UsuariosService);
    httpController = TestBed.inject(HttpTestingController);
  });

  it('listar() faz GET na URL correta', () => {
    service.listar().subscribe((usuarios) => {
      expect(usuarios).toEqual([usuarioMock]);
    });

    const req = httpController.expectOne('http://localhost:3000/usuarios');
    expect(req.request.method).toBe('GET');
    req.flush([usuarioMock]);
  });

  it('buscarPorId() faz GET com id na URL', () => {
    service.buscarPorId(1).subscribe((usuario) => {
      expect(usuario).toEqual(usuarioMock);
    });

    const req = httpController.expectOne('http://localhost:3000/usuarios/1');
    expect(req.request.method).toBe('GET');
    req.flush(usuarioMock);
  });

  it('criar() faz POST com o body do usuário', () => {
    const novoInput: UsuarioInput = {
      nome: 'Bruno',
      email: 'bruno@example.com',
      cpf: '00011122233',
      telefone: '11999998888',
      tipoTelefone: 'celular',
    };

    service.criar(novoInput).subscribe();

    const req = httpController.expectOne('http://localhost:3000/usuarios');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(novoInput);
    req.flush({ id: 2, ...novoInput });
  });

  it('atualizar() faz PUT na URL com id', () => {
    const input: UsuarioInput = {
      nome: 'Ana Atualizada',
      email: 'ana@example.com',
      cpf: '12345678901',
      telefone: '11987654321',
      tipoTelefone: 'celular',
    };

    service.atualizar(1, input).subscribe();

    const req = httpController.expectOne('http://localhost:3000/usuarios/1');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(input);
    req.flush({ id: 1, ...input });
  });

  it('excluir() faz DELETE na URL com id', () => {
    service.excluir(1).subscribe();

    const req = httpController.expectOne('http://localhost:3000/usuarios/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
