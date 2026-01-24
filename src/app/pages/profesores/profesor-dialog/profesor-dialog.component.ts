import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Profesor } from '../../../models/profesor.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profesor-dialog',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    CommonModule,
    FormsModule,
  ],
  templateUrl: './profesor-dialog.component.html'
})
export class ProfesorDialogComponent {

  form: FormGroup;
  esEdicion: boolean;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<ProfesorDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Profesor | null
  ) {
    this.esEdicion = !!data;

    this.form = this.fb.group({
      nombre: [data?.nombre ?? '', Validators.required]
    });
  }

  guardar() {
    if (this.form.invalid) return;
    this.dialogRef.close(this.form.value);
  }

  cancelar() {
    this.dialogRef.close();
  }
}
