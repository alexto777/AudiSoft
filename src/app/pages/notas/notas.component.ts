import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-notas',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Notas del estudiante</h2>
    <p>Estudiante ID: {{ estudianteId }}</p>
  `
})
export class NotasComponent implements OnInit {

  estudianteId!: number;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.estudianteId = Number(this.route.snapshot.paramMap.get('id'));
  }
}
