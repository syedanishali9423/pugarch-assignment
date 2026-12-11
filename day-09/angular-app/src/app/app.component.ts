import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-root', standalone: true, imports: [RouterOutlet, RouterLink],
  template: `<nav><a routerLink="/">Dashboard</a> <a routerLink="/facilities">Facilities</a></nav><main><router-outlet /></main>`,
})
export class AppComponent {}
