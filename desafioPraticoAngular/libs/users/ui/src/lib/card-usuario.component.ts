import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Usuario } from '@desafio-pratico-angular/users-data-access';

@Component({
  selector: 'lib-card-usuario',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './card-usuario.component.html',
  styleUrl: './card-usuario.component.scss',
})
export class CardUsuarioComponent {
  readonly usuario = input.required<Usuario>();
  readonly editar = output<Usuario>();

  onEditar(): void {
    this.editar.emit(this.usuario());
  }
}
