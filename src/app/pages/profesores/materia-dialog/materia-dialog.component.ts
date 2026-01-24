import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { NotasService } from '../../../services/notas.service';
import { MatDialog } from '@angular/material/dialog';
import { NotaDialogComponent } from '../../notas/nota-dialog/nota-dialog.component';


@Component({
  selector: 'app-materia-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatTableModule,
    MatButtonModule
  ],
  templateUrl: './materia-dialog.component.html',
  styleUrls: ['./materia-dialog.component.css']
})
export class MateriaDialogComponent implements OnInit {

  profesor!: string;
  materia!: string;
  profesorId!: number;

  displayedColumns: string[] = ['estudiante', 'nota', 'acciones'];
  estudiantes: any[] = [];

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notasService: NotasService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.profesor = this.data.profesor;
    this.materia = this.data.materia;
    this.profesorId = this.data.profesorId;

    this.cargarEstudiantes();
  }

  cargarEstudiantes() {
    this.notasService
      .getNotasPorProfesor(this.profesorId)
      .subscribe(notas => {
        this.estudiantes = notas
          .filter(n => n.materia === this.materia)
          .map(n => ({
            notaId: n.id,
            estudianteId: n.estudianteId,
            estudiante: n.estudiante,
            valor: n.valor
          }));
      });
  }

  editarNota(est: any) {
  this.dialog.open(NotaDialogComponent, {
    width: '400px',
    data: {
      notaId: est.notaId,
      estudianteId: est.estudianteId,
      estudiante: est.estudiante,
      profesorId: this.profesorId,
      materia: this.materia,
      valor: est.valor
    }
  }).afterClosed().subscribe(ok => ok && this.cargarEstudiantes());
}

eliminarNota(est: any) {
  if (!confirm('¿Eliminar nota?')) return;

  this.notasService.deleteNota(est.notaId)
    .subscribe(() => this.cargarEstudiantes());
}

agregarNota() {
    this.dialog.open(NotaDialogComponent, {
      width: '400px',
      data: {
        profesorId: this.profesorId,
        materia: this.materia,
        estudiantes: this.estudiantes.map(e => ({
          id: e.estudianteId,
          nombre: e.estudianteng
        }))
      }
    }).afterClosed().subscribe(ok => ok && this.cargarEstudiantes());
  }


}
