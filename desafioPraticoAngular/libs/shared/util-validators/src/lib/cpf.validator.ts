import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Valida um CPF brasileiro.
 * - Aceita apenas dígitos (sem máscara) ou formato 000.000.000-00
 * - Verifica os dois dígitos verificadores
 * - Rejeita CPFs com todos os dígitos iguais (111.111.111-11, etc)
 *
 * Retorna `null` se válido (ou se vazio — combine com Validators.required se obrigatório).
 * Retorna `{ cpfInvalido: true }` se inválido.
 */
export const cpfValidator: ValidatorFn = (
  control: AbstractControl
): ValidationErrors | null => {
  const valor = control.value as string | null | undefined;

  // Vazio é tratado por Validators.required separadamente
  if (!valor) return null;

  if (!isCpfValido(valor)) {
    return { cpfInvalido: true };
  }

  return null;
};

export function isCpfValido(cpf: string): boolean {
  // Remove tudo que não for dígito
  const cpfLimpo = cpf.replace(/\D/g, '');

  // Tem que ter 11 dígitos
  if (cpfLimpo.length !== 11) return false;

  // Rejeita sequências repetidas (111.111.111-11, 222.222.222-22, etc)
  if (/^(\d)\1{10}$/.test(cpfLimpo)) return false;

  // Valida primeiro dígito verificador
  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += parseInt(cpfLimpo.charAt(i), 10) * (10 - i);
  }
  let dv1 = 11 - (soma % 11);
  if (dv1 >= 10) dv1 = 0;
  if (dv1 !== parseInt(cpfLimpo.charAt(9), 10)) return false;

  // Valida segundo dígito verificador
  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += parseInt(cpfLimpo.charAt(i), 10) * (11 - i);
  }
  let dv2 = 11 - (soma % 11);
  if (dv2 >= 10) dv2 = 0;
  if (dv2 !== parseInt(cpfLimpo.charAt(10), 10)) return false;

  return true;
}
