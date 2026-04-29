import { Directive, HostListener, inject } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[libCpfMask]',
  standalone: true,
})
export class CpfMaskDirective {
  private readonly ngControl = inject(NgControl, { optional: true });

  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const valorFormatado = formatarCpf(input.value);
    input.value = valorFormatado;

    // Sincroniza com o FormControl
    if (this.ngControl?.control) {
      this.ngControl.control.setValue(valorFormatado, { emitEvent: false });
    }
  }
}

export function formatarCpf(valor: string): string {
  // Remove tudo que não for dígito
  const digits = valor.replace(/\D/g, '').slice(0, 11);

  // Aplica a máscara progressivamente
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9)
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}
