import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand navbar-dark bg-primary mb-4">
      <div class="container">
        <span class="navbar-brand">Pathology Lab</span>
        <ul class="navbar-nav">
          <li class="nav-item"><a class="nav-link" routerLink="/tests" routerLinkActive="active">Test Master</a></li>
          <li class="nav-item"><a class="nav-link" routerLink="/orders" routerLinkActive="active">Test Order</a></li>
          <li class="nav-item"><a class="nav-link" routerLink="/results" routerLinkActive="active">Result Entry</a></li>
        </ul>
      </div>
    </nav>
    <main class="container pb-5">
      <router-outlet />
    </main>
  `
})
export class AppComponent {}
