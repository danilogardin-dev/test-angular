import {
  ChangeDetectionStrategy,
  Component,
  inject,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import {
  Usuario,
  UsuarioInput,
  UsuariosStore,
} from '@desafio-pratico-angular/users-data-access';
import {
  cpfValidator,
  telefoneValidator,
} from '@desafio-pratico-angular/shared-util-validators';
import {
  CpfMaskDirective,
  TelefoneMaskDirective,
} from '@desafio-pratico-angular/shared-util-masks';
import { formatarCpf, formatarTelefone } from '@desafio-pratico-angular/shared-util-masks';

interface ModalUsuarioData {
  usuario?: Usuario;
}

@Component({
  selector: 'lib-modal-usuario',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    CpfMaskDirective,
    TelefoneMaskDirective
  ],
  templateUrl: './modal-usuario.component.html',
  styleUrl: './modal-usuario.component.scss',
})
export class ModalUsuarioComponent {
  private readonly fb = inject(FormBuilder);
  private readonly store = inject(UsuariosStore);
  private readonly dialogRef = inject(MatDialogRef<ModalUsuarioComponent>);
  private readonly data = inject<ModalUsuarioData | null>(MAT_DIALOG_DATA, {
    optional: true,
  });

  readonly modoEdicao = !!this.data?.usuario;

  readonly form: FormGroup = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    nome: ['', [Validators.required, Validators.minLength(2)]],
    cpf: ['', [Validators.required, cpfValidator]],
    telefone: ['', [Validators.required, telefoneValidator]],
    tipoTelefone: ['celular', Validators.required],
  });

  constructor() {
    if (this.data?.usuario) {
      this.form.patchValue({
        email: this.data.usuario.email,
        nome: this.data.usuario.nome,
        cpf: formatarCpf(this.data.usuario.cpf),
        telefone: formatarTelefone(this.data.usuario.telefone),
        tipoTelefone: this.data.usuario.tipoTelefone,
      });
    }
  }

  salvar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const valor = this.form.getRawValue() as UsuarioInput;
    const valorLimpo: UsuarioInput = {
      ...valor,
      cpf: valor.cpf.replace(/\D/g, ''),
      telefone: valor.telefone.replace(/\D/g, ''),
    };

    if (this.modoEdicao && this.data?.usuario) {
      this.store.atualizar(this.data.usuario.id, valorLimpo);
    } else {
      this.store.criar(valorLimpo);
    }

    this.dialogRef.close('salvo');
  }

  cancelar(): void {
    this.dialogRef.close();
  }

  // Helpers para mensagens de erro no template
  getErroMensagem(campo: string): string | null {
    const control = this.form.get(campo);
    if (!control || !control.touched || !control.errors) return null;

    const errors = control.errors;
    if (errors['required']) return 'Campo obrigatório.';
    if (errors['email']) return 'Email inválido.';
    if (errors['minlength']) return 'Nome muito curto.';
    if (errors['cpfInvalido']) return 'CPF inválido.';
    if (errors['telefoneInvalido']) return 'Telefone inválido.';
    return 'Valor inválido.';
  }
}
