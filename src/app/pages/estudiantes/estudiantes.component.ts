import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { AlertDialogComponent } from '../../shared/alert-dialog/alert-dialog.component';


import { EstudiantesService } from '../../services/estudiantes.service';
import { Estudiante } from '../../models/estudiante.model';
import { Router } from '@angular/router';


@Component({
  selector: 'app-estudiantes',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './estudiantes.component.html'
})
export class EstudiantesComponent implements OnInit {

  estudiantes: Estudiante[] = [];
  displayedColumns: string[] = ['id', 'nombre', 'acciones'];

  constructor(
    private estudiantesService: EstudiantesService,
    private router: Router,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.estudiantesService.getEstudiantes()
      .subscribe((data: Estudiante[]) => {
        this.estudiantes = data;
      });
    this.cargar();
  }

  cargar(): void {
    this.estudiantesService.getEstudiantes().subscribe(data => {
      this.estudiantes = data;
    });
  }

  verNotas(estudiante: Estudiante): void {
  this.router.navigate(['/estudiantes', estudiante.id, 'notas']);
  }

  eliminar(id: number) {
    this.estudiantesService.delete(id).subscribe({
      next: msg => {
        this.dialog.open(AlertDialogComponent, {
          data: {
            tipo: 'success',
            titulo: 'Éxito',
            mensaje: msg
          }
        });

        this.cargar();
      },
      error: err => {
        this.dialog.open(AlertDialogComponent, {
          data: {
            tipo: 'error',
            titulo: 'No se puede eliminar',
            mensaje: err.error ?? 'El estudiante tiene notas asignadas'
          }
        });
      }
    });
  }





}
