import { describe, it, expect } from 'vitest';
import { formatarCpf } from './cpf-mask.directive';
import { Component, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { CpfMaskDirective } from './cpf-mask.directive';

describe('formatarCpf', () => {
  it('vazio retorna vazio', () => {
    expect(formatarCpf('')).toBe('');
  });

  it('formata progressivamente', () => {
    expect(formatarCpf('111')).toBe('111');
    expect(formatarCpf('11144')).toBe('111.44');
    expect(formatarCpf('111444')).toBe('111.444');
    expect(formatarCpf('111444777')).toBe('111.444.777');
    expect(formatarCpf('11144477735')).toBe('111.444.777-35');
  });

  it('ignora caracteres não numéricos', () => {
    expect(formatarCpf('a1b1c1d4e4f4g7h7i7j3k5')).toBe('111.444.777-35');
  });

  it('limita a 11 dígitos', () => {
    expect(formatarCpf('1114447773599999')).toBe('111.444.777-35');
  });
});

describe('CpfMaskDirective (DOM)', () => {
  @Component({
    standalone: true,
    imports: [ReactiveFormsModule, CpfMaskDirective],
    template: `<input libCpfMask [formControl]="control" />`,
  })
  class HostComponent {
    control = new FormControl('');
  }

  it('formata o input ao digitar', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    input.value = '11144477735';
    input.dispatchEvent(new Event('input'));

    expect(input.value).toBe('111.444.777-35');
    expect(fixture.componentInstance.control.value).toBe('111.444.777-35');
  });
});
