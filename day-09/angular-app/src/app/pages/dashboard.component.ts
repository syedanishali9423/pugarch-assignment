import { Component, inject } from '@angular/core';
import { AsyncPipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FacilityService } from '../services/facility.service';
import { forkJoin, map } from 'rxjs';

@Component({
  selector: 'app-dashboard', standalone: true, imports: [AsyncPipe, DecimalPipe, RouterLink],
  template: `
  <h2>Dashboard</h2>
  @if (stats$ | async; as s) {
    <div class="cards">
      <div class="card">Facilities<b>{{ s.total }}</b></div>
      <div class="card">Avg hygiene score<b>{{ s.avg | number:'1.0-1' }}</b></div>
      <div class="card">Poor facilities (&lt;50)<b>{{ s.poor }}</b></div>
      <div class="card">Inspections<b>{{ s.inspections }}</b></div>
    </div>
    <a routerLink="/facilities">View facilities →</a>
  } @else { <p>Loading… (is json-server running on port 3000?)</p> }`,
})
export class DashboardComponent {
  private svc = inject(FacilityService);
  stats$ = forkJoin([this.svc.getFacilities(), this.svc.getInspections()]).pipe(
    map(([f, i]) => ({ total: f.length, avg: f.reduce((s, x) => s + x.hygieneScore, 0) / (f.length || 1), poor: f.filter((x) => x.hygieneScore < 50).length, inspections: i.length })));
}
