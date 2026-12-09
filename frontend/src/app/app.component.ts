import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { IconComponent } from './icon.component';

/**
 * App shell: dark sidebar on the left, white header on top, page content below.
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, DatePipe, IconComponent],
  template: `
    <div class="app-shell">

      <!-- Sidebar -->
      <aside class="sidebar" [class.open]="sidebarOpen">
        <div class="brand">
          <span class="brand-icon"><app-icon name="lab" [size]="22" /></span>
          <div>
            <div class="brand-name">Pathology Lab</div>
            <div class="brand-sub">Management System</div>
          </div>
        </div>

        <div class="nav-label">Modules</div>
        <nav class="nav-list">
          @for (item of navItems; track item.link) {
            <a class="nav-item" [routerLink]="item.link" routerLinkActive="active" (click)="sidebarOpen = false">
              <app-icon [name]="item.icon" [size]="18" />
              <span>{{ item.label }}</span>
            </a>
          }
        </nav>
      </aside>

      <!-- Dark overlay behind the sidebar on mobile -->
      @if (sidebarOpen) {
        <div class="sidebar-backdrop" (click)="sidebarOpen = false"></div>
      }

      <!-- Header + page -->
      <div class="main">
        <header class="topbar">
          <button class="icon-btn menu-btn" type="button" aria-label="Open menu" (click)="sidebarOpen = true">
            <app-icon name="menu" [size]="20" />
          </button>
          <div class="topbar-title">
            <span class="crumb">Pathology Lab /</span> {{ pageTitle }}
          </div>
          <div class="topbar-date">
            <app-icon name="calendar" [size]="16" />
            {{ today | date:'EEE, d MMM yyyy' }}
          </div>
        </header>

        <main class="content">
          <router-outlet />
        </main>
      </div>
    </div>
  `
})
export class AppComponent {

  navItems = [
    { link: '/tests', label: 'Test Master', icon: 'tube' },
    { link: '/orders', label: 'Test Order', icon: 'clipboard' },
    { link: '/results', label: 'Result Entry', icon: 'result' }
  ];

  pageTitle = '';
  sidebarOpen = false;     // only used on small screens
  today = new Date();

  constructor(router: Router, route: ActivatedRoute) {
    // After each navigation, read "data.title" from the active route.
    router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        let current = route.root;
        while (current.firstChild) {
          current = current.firstChild;
        }
        this.pageTitle = current.snapshot.data['title'] ?? '';
      }
    });
  }
}
