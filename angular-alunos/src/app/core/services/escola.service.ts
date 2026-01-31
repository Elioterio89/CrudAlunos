import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Escola } from '../models/escola.model';

@Injectable({
  providedIn: 'root'
})
export class EscolaService {
  private apiUrl = 'http://localhost:50529/api/escolas';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Escola[]> {
    return this.http.get<Escola[]>(this.apiUrl);
  }

  getById(id: number): Observable<Escola> {
    return this.http.get<Escola>(`${this.apiUrl}/${id}`);
  }

  create(escola: Escola): Observable<Escola> {
    return this.http.post<Escola>(this.apiUrl, escola);
  }

  update(id: number, escola: Escola): Observable<Escola> {
    return this.http.put<Escola>(`${this.apiUrl}/${id}`, escola);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  search(searchTerm: string): Observable<Escola[]> {
    return this.http.get<Escola[]>(`${this.apiUrl}/search/${searchTerm}`);
  }
}
