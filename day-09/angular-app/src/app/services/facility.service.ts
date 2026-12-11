import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { Facility, Inspection } from '../models/models';

@Injectable({ providedIn: 'root' })
export class FacilityService {
  private http = inject(HttpClient);                    // dependency injection
  private api = 'http://localhost:3000';
  private fail = (e: any) => throwError(() => new Error(e.message ?? 'API error'));
  getFacilities(): Observable<Facility[]> { return this.http.get<Facility[]>(`${this.api}/facilities`).pipe(catchError(this.fail)); }
  getFacility(id: number): Observable<Facility> { return this.http.get<Facility>(`${this.api}/facilities/${id}`).pipe(catchError(this.fail)); }
  getInspections(facilityId?: number): Observable<Inspection[]> {
    const q = facilityId ? `?facilityId=${facilityId}` : '';
    return this.http.get<Inspection[]>(`${this.api}/inspections${q}`).pipe(catchError(this.fail));
  }
  addInspection(i: Inspection): Observable<Inspection> { return this.http.post<Inspection>(`${this.api}/inspections`, i).pipe(catchError(this.fail)); }
}
