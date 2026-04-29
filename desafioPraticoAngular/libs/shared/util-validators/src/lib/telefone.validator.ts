import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Valida um telefone brasileiro.
 * - Aceita apenas dígitos (sem máscara) ou formato (00) 00000-0000
 * - Fixo: 10 dígitos (DDD + 8 dígitos, começando com 2-5)
 * - Celular: 11 dígitos (DDD + 9XXXXXXXX, começando com 9)
 *
 * Retorna `null` se válido (ou se vazio).
 * Retorna `{ telefoneInvalido: true }` se inválido.
 */
export const telefoneValidator: ValidatorFn = (
  control: AbstractControl
): ValidationErrors | null => {
  const valor = control.value as string | null | undefined;
  if (!valor) return null;

  if (!isTelefoneValido(valor)) {
    return { telefoneInvalido: true };
  }
  return null;
};

export function isTelefoneValido(telefone: string): boolean {
  const limpo = telefone.replace(/\D/g, '');

  // Precisa ter 10 (fixo) ou 11 (celular) dígitos
  if (limpo.length !== 10 && limpo.length !== 11) return false;

  // DDD válido (11 a 99)
  const ddd = parseInt(limpo.substring(0, 2), 10);
  if (ddd < 11 || ddd > 99) return false;

  // Celular: 11 dígitos, terceiro dígito deve ser 9
  if (limpo.length === 11 && limpo.charAt(2) !== '9') return false;

  // Fixo: 10 dígitos, terceiro dígito deve ser 2, 3, 4 ou 5
  if (limpo.length === 10) {
    const primeiro = limpo.charAt(2);
    if (!['2', '3', '4', '5'].includes(primeiro)) return false;
  }

  return true;
}
