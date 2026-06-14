import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login-page',
  template: `
    <div class="flex justify-center py-8">
      <main class="w-full max-w-md rounded-2xl bg-white p-8 shadow-soft">
        <p class="text-sm font-black uppercase tracking-wide text-mint-700">Connexion</p>
        <h1 class="mt-2 text-2xl font-black text-ink-900">Bon retour parmi nous</h1>
        <p class="mt-2 text-sm font-semibold leading-6 text-ink-600">
          Connectez-vous pour accéder au suivi de votre enfant.
        </p>

        <form class="mt-7 space-y-5" [formGroup]="form" (ngSubmit)="login()" novalidate>
          <label class="block">
            <span class="text-sm font-black text-ink-900">Email</span>
            <input
              class="mt-2 h-12 w-full rounded-lg border border-mint-100 bg-white px-4 text-base font-semibold text-ink-900 focus:outline-none focus:ring-2 focus:ring-mint-400"
              type="email" autocomplete="email" formControlName="email" placeholder="nom@exemple.com">
            <span *ngIf="isInvalid('email')" class="mt-2 block text-sm font-bold text-coral-700">
              Veuillez saisir une adresse email valide.
            </span>
          </label>

          <label class="block">
            <span class="text-sm font-black text-ink-900">Mot de passe</span>
            <input
              class="mt-2 h-12 w-full rounded-lg border border-mint-100 bg-white px-4 text-base font-semibold text-ink-900 focus:outline-none focus:ring-2 focus:ring-mint-400"
              type="password" autocomplete="current-password" formControlName="password" placeholder="Votre mot de passe">
            <span *ngIf="isInvalid('password')" class="mt-2 block text-sm font-bold text-coral-700">
              Le mot de passe est requis.
            </span>
          </label>

          <div class="flex items-center justify-between">
            <label class="inline-flex items-center gap-3 text-sm font-bold text-ink-700">
              <input class="h-5 w-5 rounded border-mint-200 text-mint-600" type="checkbox" formControlName="rememberMe">
              Se souvenir de moi
            </label>
            <a routerLink="/forgot-password" class="text-sm font-black text-mint-700 hover:text-mint-900">
              Mot de passe oublié ?
            </a>
          </div>

          <p *ngIf="errorMessage" class="rounded-lg bg-coral-50 p-3 text-sm font-bold text-coral-700">
            {{ errorMessage }}
          </p>

          <button type="submit"
                  class="h-12 w-full rounded-lg bg-ink-900 text-base font-black text-white shadow-soft transition hover:bg-ink-800">
            Connexion
          </button>
        </form>

        <p class="mt-6 text-center text-sm font-semibold text-ink-600">
          Pas encore de compte ?
          <a routerLink="/register" class="font-black text-mint-700 hover:text-mint-900">Créer un compte</a>
        </p>
      </main>
    </div>
  `
})
export class LoginPageComponent {
  readonly form = new FormGroup({
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    rememberMe: new FormControl(true, { nonNullable: true })
  });

  submitted = false;
  errorMessage = '';

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router
  ) {}

  isInvalid(name: 'email' | 'password'): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || this.submitted);
  }

  login(): void {
    this.submitted = true;
    this.errorMessage = '';
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      this.errorMessage = 'Veuillez corriger les champs en erreur.';
      return;
    }

    const { email, password, rememberMe } = this.form.getRawValue();

    this.auth.login(email, password, rememberMe).subscribe({
      next: () => this.router.navigateByUrl('/dashboard'),
      error: (error) => {
        if (error.status === 401) {
          this.errorMessage = 'Email ou mot de passe incorrect.';
        } else if (error.status === 0) {
          this.errorMessage = 'Le serveur est indisponible. Vérifiez que le backend est démarré.';
        } else {
          this.errorMessage = 'Une erreur est survenue. Veuillez réessayer.';
        }
      }
    });
  }
}
