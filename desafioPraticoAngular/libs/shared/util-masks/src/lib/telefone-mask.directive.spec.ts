import { describe, it, expect } from 'vitest';
import { formatarTelefone } from './telefone-mask.directive';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { TelefoneMaskDirective } from './telefone-mask.directive';

describe('formatarTelefone', () => {
  it('vazio retorna vazio', () => {
    expect(formatarTelefone('')).toBe('');
  });

  it('formata DDD progressivamente', () => {
    expect(formatarTelefone('1')).toBe('(1');
    expect(formatarTelefone('11')).toBe('(11');
    expect(formatarTelefone('113')).toBe('(11) 3');
  });

  it('formata fixo (10 dígitos)', () => {
    expect(formatarTelefone('1133334444')).toBe('(11) 3333-4444');
  });

  it('formata celular (11 dígitos)', () => {
    expect(formatarTelefone('11987654321')).toBe('(11) 98765-4321');
  });

  it('ignora caracteres não numéricos', () => {
    expect(formatarTelefone('(11) 9.8765-4321')).toBe('(11) 98765-4321');
  });

  it('limita a 11 dígitos', () => {
    expect(formatarTelefone('119876543219999')).toBe('(11) 98765-4321');
  });
});

describe('TelefoneMaskDirective (DOM)', () => {
  @Component({
    standalone: true,
    imports: [ReactiveFormsModule, TelefoneMaskDirective],
    template: `<input libTelefoneMask [formControl]="control" />`,
  })
  class HostComponent {
    control = new FormControl('');
  }

  it('formata o input ao digitar', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    input.value = '11987654321';
    input.dispatchEvent(new Event('input'));

    expect(input.value).toBe('(11) 98765-4321');
    expect(fixture.componentInstance.control.value).toBe('(11) 98765-4321');
  });
});
