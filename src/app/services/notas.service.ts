import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Nota } from '../models/nota.model';

@Injectable({ providedIn: 'root' })
export class NotasService {

  private apiUrl = 'http://localhost:56548/api/Notas';

  constructor(private http: HttpClient) {}

  getByEstudiante(id: number): Observable<Nota[]> {
    return this.http.get<Nota[]>(`${this.apiUrl}/estudiante/${id}`);
  }

  getNotas() {
    return this.http.get<any[]>('http://localhost:56548/api/Notas');
  }

  getNotasPorProfesor(profesorId: number) {
    return this.http.get<any[]>(
      `http://localhost:56548/api/Notas/profesor/${profesorId}`
    );
  } 

  createNota(data: any) {
  return this.http.post('http://localhost:56548/api/Notas', data);
}

updateNota(id: number, data: any) {
  return this.http.put(`http://localhost:56548/api/Notas/${id}`, data);
}

deleteNota(id: number) {
  return this.http.delete(`http://localhost:56548/api/Notas/${id}`);
}


}
