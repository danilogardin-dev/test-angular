import { describe, it, expect } from 'vitest';
import { FormControl } from '@angular/forms';
import { cpfValidator, isCpfValido } from './cpf.validator';

describe('cpfValidator', () => {
  // CPFs válidos conhecidos para testes (gerados com calculadora online)
  const cpfsValidos = [
    '11144477735',
    '111.444.777-35',
    '52998224725',
    '529.982.247-25',
  ];

  const cpfsInvalidos = [
    '12345678901', // dígitos verificadores errados
    '00000000000',
    '11111111111',
    '99999999999',
    '123', // muito curto
    'abcdefghijk', // não-numérico
    '111.444.777-30', // dígitos errados
  ];

  describe('isCpfValido (função pura)', () => {
    cpfsValidos.forEach((cpf) => {
      it(`aceita "${cpf}" como válido`, () => {
        expect(isCpfValido(cpf)).toBe(true);
      });
    });

    cpfsInvalidos.forEach((cpf) => {
      it(`rejeita "${cpf}" como inválido`, () => {
        expect(isCpfValido(cpf)).toBe(false);
      });
    });
  });

  describe('cpfValidator (ValidatorFn)', () => {
    it('retorna null para valor vazio (deixa para Validators.required)', () => {
      const control = new FormControl('');
      expect(cpfValidator(control)).toBeNull();
    });

    it('retorna null para CPF válido', () => {
      const control = new FormControl('111.444.777-35');
      expect(cpfValidator(control)).toBeNull();
    });

    it('retorna { cpfInvalido: true } para CPF inválido', () => {
      const control = new FormControl('12345678901');
      expect(cpfValidator(control)).toEqual({ cpfInvalido: true });
    });
  });
});
