import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

export interface AlertData {
  tipo: 'success' | 'error';
  titulo: string;
  mensaje: string;
}

@Component({
  selector: 'app-alert-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, MatIconModule],
  template: `
    <h2 mat-dialog-title class="dialog-title">
      <mat-icon
        [color]="data.tipo === 'error' ? 'warn' : 'primary'"
        style="vertical-align: middle; margin-right: 8px;"
      >
        {{ data.tipo === 'error' ? 'error' : 'check_circle' }}
      </mat-icon>
      {{ data.titulo }}
    </h2>

    <mat-dialog-content>
      <p>{{ data.mensaje }}</p>
    </mat-dialog-content>

    <mat-dialog-actions class="actions-end">
      <button mat-raised-button color="primary" mat-dialog-close>
        Aceptar
      </button>
    </mat-dialog-actions>

  `
})
export class AlertDialogComponent {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: AlertData
  ) {}
}
