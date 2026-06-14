import { Component } from '@angular/core';

@Component({
  selector: 'app-public-layout',
  template: `
    <div class="flex min-h-screen flex-col bg-app">
      <header class="border-b border-mint-100 bg-white/90 backdrop-blur">
        <div class="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <a routerLink="/" class="flex items-center gap-3">
            <span class="grid h-11 w-11 place-items-center rounded-lg bg-coral-100 text-sm font-black text-coral-800 shadow-soft">MC</span>
            <span>
              <span class="block text-base font-black text-ink-900">MyChildMood</span>
              <span class="hidden text-xs font-semibold text-ink-500 sm:block">Suivi quotidien pour votre enfant</span>
            </span>
          </a>

          <nav class="flex items-center gap-2" aria-label="Navigation publique">
            <a routerLink="/" routerLinkActive="bg-mint-50 text-ink-900" [routerLinkActiveOptions]="{ exact: true }"
               class="touch-target flex items-center rounded-lg px-3 text-sm font-black text-ink-600">
              Accueil
            </a>
            <a routerLink="/login" routerLinkActive="bg-mint-50 text-ink-900"
               class="touch-target flex items-center rounded-lg px-3 text-sm font-black text-ink-600">
              Se connecter
            </a>
            <a routerLink="/register" routerLinkActive="bg-ink-800"
               class="touch-target flex items-center rounded-lg bg-ink-900 px-4 text-sm font-black text-white">
              Créer un compte
            </a>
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
export class PublicLayoutComponent {}
