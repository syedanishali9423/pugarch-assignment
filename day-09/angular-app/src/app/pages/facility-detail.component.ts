import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { FacilityService } from '../services/facility.service';
import { Facility, Inspection } from '../models/models';

@Component({
  selector: 'app-facility-detail', standalone: true, imports: [ReactiveFormsModule, RouterLink, DatePipe],
  template: `
  <a routerLink="/facilities">← Back</a>
  @if (facility(); as f) {
    <h2>{{ f.name }} <small>({{ f.location }})</small></h2><p>Hygiene score: <b>{{ f.hygieneScore }}</b></p>
  }
  <h3>New inspection</h3>
  <form [formGroup]="form" (ngSubmit)="submit()" class="form">
    <input type="number" placeholder="Score 0-100" formControlName="score" />
    <input placeholder="Notes" formControlName="notes" />
    <input type="date" formControlName="inspectedOn" />
    <button [disabled]="form.invalid">Save inspection</button>
    @if (form.controls.score.touched && form.controls.score.invalid) { <span class="error">Score must be 0-100</span> }
  </form>
  @if (error()) { <p class="error">{{ error() }}</p> }
  <h3>Inspection history</h3>
  <ul>@for (i of history(); track i.id) { <li>{{ i.inspectedOn | date:'mediumDate' }} — score {{ i.score }} — {{ i.notes }}</li> } @empty { <li>No inspections yet</li> }</ul>`,
})
export class FacilityDetailComponent {
  private svc = inject(FacilityService); private fb = inject(FormBuilder);
  private id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));         // route parameter
  facility = signal<Facility | null>(null); history = signal<Inspection[]>([]); error = signal('');
  form = this.fb.nonNullable.group({
    score: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
    notes: ['', Validators.required], inspectedOn: [new Date().toISOString().slice(0, 10), Validators.required],
  });
  constructor() {
    this.svc.getFacility(this.id).subscribe({ next: (f) => this.facility.set(f), error: (e) => this.error.set(e.message) });
    this.load();
  }
  load() { this.svc.getInspections(this.id).subscribe((h) => this.history.set([...h].sort((a, b) => b.inspectedOn.localeCompare(a.inspectedOn)))); }
  submit() {
    if (this.form.invalid) return;
    this.svc.addInspection({ facilityId: this.id, ...this.form.getRawValue() }).subscribe({
      next: () => { this.form.reset({ score: 0, notes: '', inspectedOn: new Date().toISOString().slice(0, 10) }); this.load(); },
      error: (e) => this.error.set(e.message) });
  }
}
