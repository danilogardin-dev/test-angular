import { describe, it, expect } from 'vitest';
import { FormControl } from '@angular/forms';
import { telefoneValidator, isTelefoneValido } from './telefone.validator';

describe('telefoneValidator', () => {
  describe('isTelefoneValido (função pura)', () => {
    it('aceita celular com 11 dígitos começando com 9', () => {
      expect(isTelefoneValido('11987654321')).toBe(true);
      expect(isTelefoneValido('(11) 98765-4321')).toBe(true);
    });

    it('aceita fixo com 10 dígitos começando com 2-5', () => {
      expect(isTelefoneValido('1133334444')).toBe(true);
      expect(isTelefoneValido('1124441234')).toBe(true);
      expect(isTelefoneValido('1155551234')).toBe(true);
    });

    it('rejeita celular sem 9 no terceiro dígito', () => {
      expect(isTelefoneValido('11887654321')).toBe(false);
    });

    it('rejeita fixo começando com 1, 6, 7, 8 ou 9', () => {
      expect(isTelefoneValido('1188887777')).toBe(false);
    });

    it('rejeita DDDs inválidos (< 11)', () => {
      expect(isTelefoneValido('1098765432')).toBe(false);
      expect(isTelefoneValido('0098765432')).toBe(false);
    });

    it('rejeita comprimentos errados', () => {
      expect(isTelefoneValido('123')).toBe(false);
      expect(isTelefoneValido('123456789012')).toBe(false);
    });

    it('rejeita strings não numéricas', () => {
      expect(isTelefoneValido('abcdefghij')).toBe(false);
    });
  });

  describe('telefoneValidator (ValidatorFn)', () => {
    it('retorna null para valor vazio', () => {
      const control = new FormControl('');
      expect(telefoneValidator(control)).toBeNull();
    });

    it('retorna null para telefone válido', () => {
      const control = new FormControl('11987654321');
      expect(telefoneValidator(control)).toBeNull();
    });

    it('retorna { telefoneInvalido: true } para telefone inválido', () => {
      const control = new FormControl('123');
      expect(telefoneValidator(control)).toEqual({ telefoneInvalido: true });
    });
  });
});
