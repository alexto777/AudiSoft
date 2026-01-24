import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { NotasService } from '../../../services/notas.service';

@Component({
  selector: 'app-nota-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatInputModule
  ],
  templateUrl: './nota-dialog.component.html'
})
export class NotaDialogComponent {

  valor!: number;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<NotaDialogComponent>,
    private notasService: NotasService
  ) {
    this.valor = data.valor ?? null;
  }

  guardar() {
  if (this.valor == null || this.valor < 0 || this.valor > 5) {
    alert('La nota debe estar entre 0 y 5');
    return;
  }

  const payload = {
    estudianteId: this.data.estudianteId,
    profesorId: this.data.profesorId,
    materia: this.data.materia,
    valor: Number(this.valor)
  };

  const request$ = this.data.notaId
    ? this.notasService.updateNota(this.data.notaId, payload)
    : this.notasService.createNota(payload);

  request$.subscribe(() => this.dialogRef.close(true));
}
  

}
