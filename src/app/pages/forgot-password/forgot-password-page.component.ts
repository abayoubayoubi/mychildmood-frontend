import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-forgot-password-page',
  template: `
    <div class="flex justify-center py-8">
      <main class="w-full max-w-md rounded-2xl bg-white p-8 shadow-soft">
        <p class="text-sm font-black uppercase tracking-wide text-mint-700">Récupération</p>

        <!-- Étape 1 : email -->
        <ng-container *ngIf="step === 'email'">
          <h1 class="mt-2 text-2xl font-black text-ink-900">Mot de passe oublié</h1>
          <p class="mt-2 text-sm font-semibold leading-6 text-ink-600">
            Saisissez votre email pour recevoir un lien de réinitialisation.
          </p>

          <form class="mt-7 space-y-5" [formGroup]="emailForm" (ngSubmit)="sendLink()" novalidate>
            <label class="block">
              <span class="text-sm font-black text-ink-900">Email</span>
              <input class="input-field" type="email" formControlName="email" placeholder="nom@exemple.com">
              <span *ngIf="emailInvalid" class="error-text">Veuillez saisir une adresse email valide.</span>
            </label>
            <p *ngIf="errorMessage" class="rounded-lg bg-coral-50 p-3 text-sm font-bold text-coral-700">{{ errorMessage }}</p>
            <button type="submit" [disabled]="sending"
                    class="h-12 w-full rounded-lg bg-ink-900 text-base font-black text-white shadow-soft transition hover:bg-ink-800 disabled:opacity-60">
              {{ sending ? 'Envoi...' : 'Envoyer le lien de réinitialisation' }}
            </button>
          </form>
        </ng-container>

        <!-- Étape 2 : confirmation d'envoi -->
        <ng-container *ngIf="step === 'sent'">
          <span class="mt-4 grid h-12 w-12 place-items-center rounded-lg bg-sky-100 text-sky-700">
            <app-icon name="mail" class="h-6 w-6"></app-icon>
          </span>
          <h1 class="mt-3 text-2xl font-black text-ink-900">Lien envoyé</h1>
          <p class="mt-2 text-sm font-semibold leading-6 text-ink-600">
            Si un compte existe avec cet email, un lien de réinitialisation a été généré.
            Ouvrez ce lien, ou saisissez le code de réinitialisation ci-dessous.
          </p>
          <button type="button" (click)="step = 'reset'"
                  class="mt-6 h-12 w-full rounded-lg bg-mint-500 text-base font-black text-white shadow-soft transition hover:bg-mint-700">
            J'ai mon code de réinitialisation
          </button>
        </ng-container>

        <!-- Étape 3 : nouveau mot de passe -->
        <ng-container *ngIf="step === 'reset'">
          <h1 class="mt-2 text-2xl font-black text-ink-900">Réinitialiser le mot de passe</h1>
          <p class="mt-2 text-sm font-semibold leading-6 text-ink-600">
            Choisissez un nouveau mot de passe pour votre compte.
          </p>

          <form class="mt-7 space-y-5" [formGroup]="resetForm" (ngSubmit)="resetPassword()" novalidate>
            <label *ngIf="!tokenFromLink" class="block">
              <span class="text-sm font-black text-ink-900">Code de réinitialisation</span>
              <input class="input-field" type="text" formControlName="token" placeholder="Code reçu dans le lien">
              <span *ngIf="resetInvalid('token')" class="error-text">Le code est requis.</span>
            </label>
            <label class="block">
              <span class="text-sm font-black text-ink-900">Nouveau mot de passe</span>
              <input class="input-field" type="password" formControlName="password" placeholder="6 caractères minimum">
              <span *ngIf="resetInvalid('password')" class="error-text">Mot de passe requis (6 caractères min).</span>
            </label>
            <label class="block">
              <span class="text-sm font-black text-ink-900">Confirmer le nouveau mot de passe</span>
              <input class="input-field" type="password" formControlName="confirmPassword" placeholder="Confirmez le mot de passe">
              <span *ngIf="mismatch" class="error-text">Les mots de passe ne correspondent pas.</span>
            </label>
            <p *ngIf="errorMessage" class="rounded-lg bg-coral-50 p-3 text-sm font-bold text-coral-700">{{ errorMessage }}</p>
            <button type="submit" [disabled]="sending"
                    class="h-12 w-full rounded-lg bg-ink-900 text-base font-black text-white shadow-soft transition hover:bg-ink-800 disabled:opacity-60">
              {{ sending ? 'Réinitialisation...' : 'Réinitialiser' }}
            </button>
          </form>
        </ng-container>

        <!-- Étape 4 : succès -->
        <ng-container *ngIf="step === 'done'">
          <span class="mt-4 grid h-12 w-12 place-items-center rounded-lg bg-mint-100 text-mint-700">
            <app-icon name="check-circle" class="h-6 w-6"></app-icon>
          </span>
          <h1 class="mt-3 text-2xl font-black text-ink-900">Mot de passe réinitialisé</h1>
          <p class="mt-2 text-sm font-semibold leading-6 text-ink-600">
            Vous pouvez maintenant vous connecter avec votre nouveau mot de passe.
          </p>
          <a routerLink="/login"
             class="mt-6 flex h-12 w-full items-center justify-center rounded-lg bg-ink-900 text-base font-black text-white shadow-soft transition hover:bg-ink-800">
            Retour à la connexion
          </a>
        </ng-container>

        <p *ngIf="step === 'email'" class="mt-6 text-center text-sm font-semibold text-ink-600">
          <a routerLink="/login" class="font-black text-mint-700 hover:text-mint-900">Retour à la connexion</a>
        </p>
      </main>
    </div>
  `
})
export class ForgotPasswordPageComponent implements OnInit {
  step: 'email' | 'sent' | 'reset' | 'done' = 'email';
  submitted = false;
  resetSubmitted = false;
  sending = false;
  errorMessage = '';
  tokenFromLink = false;

  readonly emailForm = new FormGroup({
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] })
  });

  readonly resetForm = new FormGroup({
    token: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(6)] }),
    confirmPassword: new FormControl('', { nonNullable: true, validators: [Validators.required] })
  });

  constructor(
    private readonly auth: AuthService,
    private readonly route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Lien /reset-password?token=... (affiché dans la console backend en dev)
    const token = this.route.snapshot.queryParamMap.get('token');
    if (token) {
      this.resetForm.controls.token.setValue(token);
      this.tokenFromLink = true;
      this.step = 'reset';
    }
  }

  get emailInvalid(): boolean {
    const control = this.emailForm.controls.email;
    return control.invalid && (control.touched || this.submitted);
  }

  get mismatch(): boolean {
    const { password, confirmPassword } = this.resetForm.getRawValue();
    return this.resetSubmitted && !!password && !!confirmPassword && password !== confirmPassword;
  }

  resetInvalid(name: 'token' | 'password' | 'confirmPassword'): boolean {
    const control = this.resetForm.controls[name];
    return control.invalid && (control.touched || this.resetSubmitted);
  }

  sendLink(): void {
    this.submitted = true;
    this.errorMessage = '';
    this.emailForm.markAllAsTouched();
    if (this.emailForm.invalid) {
      return;
    }

    this.sending = true;
    this.auth.forgotPassword(this.emailForm.controls.email.value).subscribe({
      next: () => {
        this.sending = false;
        this.step = 'sent';
      },
      error: (error) => {
        this.sending = false;
        this.errorMessage = error.status === 0
          ? 'Le serveur est indisponible. Vérifiez que le backend est démarré.'
          : 'Une erreur est survenue. Veuillez réessayer.';
      }
    });
  }

  resetPassword(): void {
    this.resetSubmitted = true;
    this.errorMessage = '';
    this.resetForm.markAllAsTouched();
    if (this.resetForm.invalid || this.mismatch) {
      return;
    }

    const { token, password } = this.resetForm.getRawValue();
    this.sending = true;
    this.auth.resetPassword(token, password).subscribe({
      next: () => {
        this.sending = false;
        this.step = 'done';
      },
      error: (error) => {
        this.sending = false;
        if (error.status === 401) {
          this.errorMessage = 'Code invalide ou expiré. Refaites une demande de réinitialisation.';
        } else if (error.status === 0) {
          this.errorMessage = 'Le serveur est indisponible. Vérifiez que le backend est démarré.';
        } else {
          this.errorMessage = 'Une erreur est survenue. Veuillez réessayer.';
        }
      }
    });
  }
}
