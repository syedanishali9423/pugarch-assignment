import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard.component';
import { FacilityListComponent } from './pages/facility-list.component';
import { FacilityDetailComponent } from './pages/facility-detail.component';
import { authGuard } from './guards/api-health.guard';
export const routes: Routes = [
  { path: '', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'facilities', component: FacilityListComponent },
  { path: 'facilities/:id', component: FacilityDetailComponent },
  { path: '**', redirectTo: '' },
];
