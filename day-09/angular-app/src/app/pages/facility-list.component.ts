import { Component, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacilityService } from '../services/facility.service';
import { Facility } from '../models/models';

@Component({
  selector: 'app-facility-list', standalone: true, imports: [FormsModule, RouterLink],
  template: `
  <h2>Facilities</h2>
  <div class="bar">
    <input placeholder="Search name" [ngModel]="search()" (ngModelChange)="search.set($event)" />   <!-- two-way binding -->
    <select [ngModel]="filter()" (ngModelChange)="filter.set($event)"><option value="all">All</option><option value="poor">Poor (&lt;50)</option><option value="good">Good (&ge;50)</option></select>
    <select [ngModel]="sortBy()" (ngModelChange)="sortBy.set($event)"><option value="name">Sort: name</option><option value="score">Sort: score</option></select>
  </div>
  @if (error()) { <p class="error">{{ error() }}</p> }
  <table><tr><th>Name</th><th>Location</th><th>Score</th></tr>
    @for (f of shown(); track f.id) {
      <tr><td><a [routerLink]="['/facilities', f.id]">{{ f.name }}</a></td><td>{{ f.location }}</td>
          <td [class.bad]="f.hygieneScore < 50">{{ f.hygieneScore }}</td></tr>
    } @empty { <tr><td colspan="3">No facilities</td></tr> }
  </table>`,
})
export class FacilityListComponent {
  private svc = inject(FacilityService);
  facilities = signal<Facility[]>([]); error = signal(''); search = signal(''); filter = signal('all'); sortBy = signal('name');
  shown = computed(() => this.facilities()
    .filter((f) => f.name.toLowerCase().includes(this.search().toLowerCase()))
    .filter((f) => this.filter() === 'all' || (this.filter() === 'poor') === f.hygieneScore < 50)
    .sort((a, b) => (this.sortBy() === 'score' ? a.hygieneScore - b.hygieneScore : a.name.localeCompare(b.name))));
  constructor() { this.svc.getFacilities().subscribe({ next: (d) => this.facilities.set(d), error: (e) => this.error.set(e.message) }); }
}
