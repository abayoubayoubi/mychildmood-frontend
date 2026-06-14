import { Component } from '@angular/core';

@Component({
  selector: 'app-landing-page',
  template: `
    <section class="grid gap-10 py-10 lg:grid-cols-2 lg:items-center lg:py-16">
      <div>
        <p class="text-sm font-black uppercase tracking-wide text-mint-700">MyChildMood</p>
        <h1 class="mt-3 text-4xl font-black leading-tight text-ink-900 sm:text-5xl">
          Suivez l'état quotidien de votre enfant, en toute sérénité.
        </h1>
        <p class="mt-5 max-w-xl text-lg font-semibold leading-8 text-ink-600">
          MyChildMood aide les parents et responsables à suivre, jour après jour, l'état d'un enfant
          malade ou ayant des difficultés à exprimer ce qu'il ressent : humeur, douleur, température,
          sommeil et bien plus, regroupés dans un espace simple et rassurant.
        </p>

        <div class="mt-8 flex flex-wrap gap-3">
          <a routerLink="/login"
             class="flex h-12 items-center rounded-lg bg-ink-900 px-6 text-base font-black text-white shadow-soft transition hover:bg-ink-800">
            Se connecter
          </a>
          <a routerLink="/register"
             class="flex h-12 items-center rounded-lg border-2 border-mint-300 bg-white px-6 text-base font-black text-mint-700 shadow-soft transition hover:bg-mint-50">
            Créer un compte
          </a>
        </div>
      </div>

      <div class="grid gap-4 sm:grid-cols-2">
        <article class="surface-card p-5">
          <span class="grid h-12 w-12 place-items-center rounded-lg bg-mint-100 text-mint-700">
            <app-icon name="face-smile" class="h-6 w-6"></app-icon>
          </span>
          <h2 class="mt-3 text-base font-black text-ink-900">Humeur du jour</h2>
          <p class="mt-1 text-sm font-semibold leading-6 text-ink-600">Un enregistrement rapide et visuel de l'humeur.</p>
        </article>
        <article class="surface-card p-5">
          <span class="grid h-12 w-12 place-items-center rounded-lg bg-coral-100 text-coral-700">
            <app-icon name="heart-pulse" class="h-6 w-6"></app-icon>
          </span>
          <h2 class="mt-3 text-base font-black text-ink-900">Suivi santé</h2>
          <p class="mt-1 text-sm font-semibold leading-6 text-ink-600">Température, douleur, sommeil et médicaments.</p>
        </article>
        <article class="surface-card p-5">
          <span class="grid h-12 w-12 place-items-center rounded-lg bg-sky-100 text-sky-700">
            <app-icon name="chart-bar" class="h-6 w-6"></app-icon>
          </span>
          <h2 class="mt-3 text-base font-black text-ink-900">Historique complet</h2>
          <p class="mt-1 text-sm font-semibold leading-6 text-ink-600">Tous les états enregistrés, jour après jour.</p>
        </article>
        <article class="surface-card p-5">
          <span class="grid h-12 w-12 place-items-center rounded-lg bg-lavender-100 text-lavender-500">
            <app-icon name="users" class="h-6 w-6"></app-icon>
          </span>
          <h2 class="mt-3 text-base font-black text-ink-900">Pensé pour les parents</h2>
          <p class="mt-1 text-sm font-semibold leading-6 text-ink-600">L'enfant n'utilise jamais l'application : tout est fait pour vous.</p>
        </article>
      </div>
    </section>
  `
})
export class LandingPageComponent {}
