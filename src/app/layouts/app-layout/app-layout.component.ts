import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-layout',
  template: `
    <div class="flex min-h-screen flex-col bg-app">
      <header class="sticky top-0 z-40 border-b border-mint-100/80 bg-white/90 backdrop-blur">
        <div class="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <a routerLink="/dashboard" class="flex items-center gap-3">
            <span class="grid h-11 w-11 place-items-center rounded-lg bg-coral-100 text-sm font-black text-coral-800 shadow-soft">MC</span>
            <span>
              <span class="block text-base font-black text-ink-900">MyChildMood</span>
              <span class="hidden text-xs font-semibold text-ink-500 sm:block">Espace responsable</span>
            </span>
          </a>

          <nav class="flex items-center gap-2" aria-label="Navigation principale">
            <a routerLink="/dashboard" routerLinkActive="bg-mint-50 text-ink-900"
               class="touch-target flex items-center rounded-lg px-3 text-sm font-black text-ink-600">
              Dashboard
            </a>
            <a routerLink="/daily-entry" routerLinkActive="bg-mint-50 text-ink-900"
               class="touch-target flex items-center rounded-lg px-3 text-sm font-black text-ink-600">
              Enregistrer état
            </a>
            <button type="button" (click)="logout()"
                    class="touch-target flex items-center gap-2 rounded-lg bg-ink-900 px-4 text-sm font-black text-white transition hover:bg-ink-800">
              <app-icon name="logout" class="h-4 w-4"></app-icon>
              Déconnexion
            </button>
          </nav>
        </div>
      </header>

      <main class="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <router-outlet></router-outlet>
      </main>

      <footer class="border-t border-mint-100 bg-white/70 py-5 text-center text-sm font-semibold text-ink-500">
        MyChildMood — Suivi parental bienveillant
      </footer>
    </div>
  `
})
export class AppLayoutComponent {
  constructor(
    private readonly auth: AuthService,
    private readonly router: Router
  ) {}

  logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/');
  }
}
