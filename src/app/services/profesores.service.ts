import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Profesor } from '../models/profesor.model';


@Injectable({
  providedIn: 'root'
})
export class ProfesoresService {

  private apiUrl = 'http://localhost:56548/api/profesores'; 

  constructor(private http: HttpClient) {}

  getProfesoresConMaterias(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/materias`);
  }
  getAll(): Observable<Profesor[]> {
    return this.http.get<Profesor[]>(this.apiUrl);
  } 
  delete(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' });
  }
  create(profesor: Partial<Profesor>): Observable<any> {
    return this.http.post(this.apiUrl, profesor, { responseType: 'text' });
  }
  update(id: number, profesor: Partial<Profesor>): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, profesor, { responseType: 'text' });
  }

}
