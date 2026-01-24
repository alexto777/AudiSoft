import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MateriaDialogComponent } from './materia-dialog/materia-dialog.component';
import { ProfesoresService } from '../../services/profesores.service';
import { NotasService } from '../../services/notas.service';

import { ProfesorDialogComponent } from './profesor-dialog/profesor-dialog.component';
import { AlertDialogComponent } from '../../shared/alert-dialog/alert-dialog.component';
import { MatTableDataSource } from '@angular/material/table';


@Component({
  selector: 'app-profesores',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatDialogModule
  ],
  templateUrl: './profesores.component.html',
  styleUrls: ['./profesores.component.css']
})

export class ProfesoresComponent implements OnInit {

  displayedColumns: string[] = ['profesor', 'materia', 'accion'];
  dataSource = new MatTableDataSource<any>();


  constructor(
    private dialog: MatDialog,
    private profesoresService: ProfesoresService,
    private notasService: NotasService
  ) {}

  ngOnInit(): void {
  this.notasService.getNotas().subscribe(notas => {

    // Transformar notas → profesor + materia
    const filas = notas.map(n => ({
      profesorId: n.profesorId,
      profesor: n.profesor,
      materia: n.materia
    }));

    // Eliminar duplicados (profesor + materia)
    this.dataSource.data = filas.filter(
      (fila, index, self) =>
        index === self.findIndex(f =>
          f.profesorId === fila.profesorId &&
          f.materia === fila.materia
        )
    );


    console.log('DATA SOURCE PROFESORES:', this.dataSource);
  });
}

  verMateria(row: any) {
    this.dialog.open(MateriaDialogComponent, {
      width: '900px',
      data: {
        profesorId: row.profesorId,
        profesor: row.profesor,
        materia: row.materia
      }
    });
  }

  cargarProfesores() {
    this.profesoresService.getProfesoresConMaterias().subscribe(data => {
      this.dataSource.data = data;
    });
  }


  crearProfesor() {
    this.dialog.open(ProfesorDialogComponent, {
      width: '400px',
      data: { nombre: '' }
    }).afterClosed().subscribe(result => {
      if (!result) return;

      this.profesoresService.create(result).subscribe(() => {
        this.alerta('success', 'Profesor creado', 'El profesor fue creado exitosamente');
        this.cargarProfesores();
      });
    });
  }

  editarProfesor(profesor: any) {
    this.dialog.open(ProfesorDialogComponent, {
      width: '400px',
      data: { ...profesor }
    }).afterClosed().subscribe(result => {
      if (!result) return;

      this.profesoresService.update(profesor.id, result).subscribe(() => {
        this.alerta('success', 'Profesor actualizado', 'Información actualizada correctamente');
        this.cargarProfesores();
      });
    });
  }

  eliminarProfesor(profesor: any) {
    this.profesoresService.delete(profesor.id).subscribe({
      next: () => {
        this.alerta('success', 'Profesor eliminado', 'El profesor fue eliminado correctamente');
        this.cargarProfesores();
      },
      error: () => {
        this.alerta(
          'error',
          'No se puede eliminar',
          'El profesor tiene estudiantes con notas asignadas'
        );
      }
    });
  }

  alerta(tipo: 'success' | 'error', titulo: string, mensaje: string) {
    this.dialog.open(AlertDialogComponent, {
      data: { tipo, titulo, mensaje }
    });
  }

}
