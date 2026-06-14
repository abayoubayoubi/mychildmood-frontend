import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { COMMUNICATION_TO_API, GENDER_TO_API, RegisterPayload } from '../../models/app.models';
import { AuthService } from '../../services/auth.service';

function matchValidator(field: string, confirmField: string) {
  return (group: AbstractControl): ValidationErrors | null => {
    const value = group.get(field)?.value;
    const confirm = group.get(confirmField)?.value;
    return value && confirm && value !== confirm ? { [confirmField + 'Mismatch']: true } : null;
  };
}

@Component({
  selector: 'app-register-page',
  template: `
    <div class="flex justify-center py-8">
      <main class="w-full max-w-3xl rounded-2xl bg-white p-8 shadow-soft">
        <p class="text-sm font-black uppercase tracking-wide text-mint-700">Inscription</p>
        <h1 class="mt-2 text-2xl font-black text-ink-900">Créer un compte MyChildMood</h1>
        <p class="mt-2 text-sm font-semibold leading-6 text-ink-600">
          Renseignez vos informations puis le profil de votre enfant pour démarrer le suivi.
        </p>

        <form class="mt-8 space-y-10" [formGroup]="form" (ngSubmit)="register()" novalidate>

          <!-- Partie 1 : Responsable -->
          <fieldset formGroupName="guardian" class="space-y-5">
            <legend class="flex items-center gap-3 text-lg font-black text-ink-900">
              <span class="grid h-8 w-8 place-items-center rounded-full bg-mint-100 text-sm text-mint-900">1</span>
              Informations du responsable
            </legend>

            <div class="grid gap-5 sm:grid-cols-2">
              <label class="block">
                <span class="text-sm font-black text-ink-900">Prénom</span>
                <input class="input-field" type="text" formControlName="firstName" placeholder="Prénom">
                <span *ngIf="isInvalid('guardian.firstName')" class="error-text">Le prénom est requis.</span>
              </label>
              <label class="block">
                <span class="text-sm font-black text-ink-900">Nom</span>
                <input class="input-field" type="text" formControlName="lastName" placeholder="Nom">
                <span *ngIf="isInvalid('guardian.lastName')" class="error-text">Le nom est requis.</span>
              </label>
              <label class="block">
                <span class="text-sm font-black text-ink-900">Email</span>
                <input class="input-field" type="email" formControlName="email" placeholder="nom@exemple.com">
                <span *ngIf="isInvalid('guardian.email')" class="error-text">Email valide requis.</span>
              </label>
              <label class="block">
                <span class="text-sm font-black text-ink-900">Confirmation email</span>
                <input class="input-field" type="email" formControlName="confirmEmail" placeholder="Confirmez l'email">
                <span *ngIf="hasGroupError('confirmEmailMismatch')" class="error-text">Les emails ne correspondent pas.</span>
              </label>
              <label class="block">
                <span class="text-sm font-black text-ink-900">Mot de passe</span>
                <input class="input-field" type="password" formControlName="password" placeholder="6 caractères minimum">
                <span *ngIf="isInvalid('guardian.password')" class="error-text">Mot de passe requis (6 caractères min).</span>
              </label>
              <label class="block">
                <span class="text-sm font-black text-ink-900">Confirmation mot de passe</span>
                <input class="input-field" type="password" formControlName="confirmPassword" placeholder="Confirmez le mot de passe">
                <span *ngIf="hasGroupError('confirmPasswordMismatch')" class="error-text">Les mots de passe ne correspondent pas.</span>
              </label>
              <label class="block sm:col-span-2">
                <span class="text-sm font-black text-ink-900">Téléphone</span>
                <input class="input-field" type="tel" formControlName="phone" placeholder="06 12 34 56 78">
                <span *ngIf="isInvalid('guardian.phone')" class="error-text">Le téléphone est requis.</span>
              </label>
            </div>

            <div>
              <span class="text-sm font-black text-ink-900">Êtes-vous le parent de l'enfant ?</span>
              <div class="mt-2 flex gap-3">
                <label class="inline-flex items-center gap-2 rounded-lg border border-mint-100 px-4 py-2 text-sm font-bold text-ink-700">
                  <input type="radio" [value]="true" formControlName="isParent" class="h-4 w-4 text-mint-600"> Oui
                </label>
                <label class="inline-flex items-center gap-2 rounded-lg border border-mint-100 px-4 py-2 text-sm font-bold text-ink-700">
                  <input type="radio" [value]="false" formControlName="isParent" class="h-4 w-4 text-mint-600"> Non
                </label>
              </div>
            </div>

            <label *ngIf="form.controls.guardian.controls.isParent.value === false" class="block">
              <span class="text-sm font-black text-ink-900">Relation avec l'enfant</span>
              <input class="input-field" type="text" formControlName="relationship" placeholder="Ex. : oncle, tuteur, assistante familiale...">
            </label>
          </fieldset>

          <!-- Partie 2 : Profil de l'enfant -->
          <fieldset formGroupName="child" class="space-y-5">
            <legend class="flex items-center gap-3 text-lg font-black text-ink-900">
              <span class="grid h-8 w-8 place-items-center rounded-full bg-sky-100 text-sm text-sky-900">2</span>
              Profil de l'enfant
            </legend>

            <p class="text-sm font-black uppercase tracking-wide text-sky-700">Informations générales</p>
            <div class="grid gap-5 sm:grid-cols-2">
              <label class="block">
                <span class="text-sm font-black text-ink-900">Prénom</span>
                <input class="input-field" type="text" formControlName="firstName" placeholder="Prénom de l'enfant">
                <span *ngIf="isInvalid('child.firstName')" class="error-text">Le prénom est requis.</span>
              </label>
              <label class="block">
                <span class="text-sm font-black text-ink-900">Nom</span>
                <input class="input-field" type="text" formControlName="lastName" placeholder="Nom de l'enfant">
                <span *ngIf="isInvalid('child.lastName')" class="error-text">Le nom est requis.</span>
              </label>
              <label class="block">
                <span class="text-sm font-black text-ink-900">Date de naissance</span>
                <input class="input-field" type="date" formControlName="birthDate">
                <span *ngIf="isInvalid('child.birthDate')" class="error-text">La date de naissance est requise.</span>
              </label>
              <label class="block">
                <span class="text-sm font-black text-ink-900">Genre</span>
                <select class="input-field" formControlName="gender">
                  <option value="">Sélectionner...</option>
                  <option value="fille">Fille</option>
                  <option value="garcon">Garçon</option>
                  <option value="autre">Autre</option>
                </select>
              </label>
              <label class="block">
                <span class="text-sm font-black text-ink-900">Poids (kg)</span>
                <input class="input-field" type="number" formControlName="weight" placeholder="Ex. : 25">
              </label>
              <label class="block">
                <span class="text-sm font-black text-ink-900">Taille (cm)</span>
                <input class="input-field" type="number" formControlName="height" placeholder="Ex. : 120">
              </label>
            </div>

            <p class="pt-2 text-sm font-black uppercase tracking-wide text-sky-700">Situation de santé</p>
            <div class="grid gap-5 sm:grid-cols-2">
              <label class="block sm:col-span-2">
                <span class="text-sm font-black text-ink-900">Condition principale ou maladie suivie</span>
                <input class="input-field" type="text" formControlName="condition" placeholder="Ex. : asthme, leucémie, trouble autistique...">
              </label>
              <label class="block">
                <span class="text-sm font-black text-ink-900">Difficultés de communication</span>
                <select class="input-field" formControlName="communication">
                  <option value="aucune">Aucune</option>
                  <option value="difficulte-a-parler">Difficulté à parler</option>
                  <option value="ne-parle-pas">Ne parle pas</option>
                  <option value="gestes">Utilise des gestes</option>
                  <option value="autre">Autre</option>
                </select>
              </label>
              <label class="block">
                <span class="text-sm font-black text-ink-900">Allergies connues</span>
                <input class="input-field" type="text" formControlName="allergies" placeholder="Ex. : arachides, pénicilline...">
              </label>
              <label class="block">
                <span class="text-sm font-black text-ink-900">Médicaments ou traitements actuels</span>
                <input class="input-field" type="text" formControlName="medications" placeholder="Ex. : Ventoline 2x/jour">
              </label>
              <label class="block">
                <span class="text-sm font-black text-ink-900">Besoins particuliers à surveiller</span>
                <input class="input-field" type="text" formControlName="specialNeeds" placeholder="Ex. : hydratation, fatigue...">
              </label>
            </div>

            <p class="pt-2 text-sm font-black uppercase tracking-wide text-sky-700">Contact médical</p>
            <div class="grid gap-5 sm:grid-cols-2">
              <label class="block">
                <span class="text-sm font-black text-ink-900">Nom du médecin référent</span>
                <input class="input-field" type="text" formControlName="doctorName" placeholder="Dr ...">
              </label>
              <label class="block">
                <span class="text-sm font-black text-ink-900">Téléphone du médecin</span>
                <input class="input-field" type="tel" formControlName="doctorPhone" placeholder="01 23 45 67 89">
              </label>
              <label class="block sm:col-span-2">
                <span class="text-sm font-black text-ink-900">Notes médicales importantes</span>
                <textarea class="input-field min-h-[100px] py-3" formControlName="medicalNotes"
                          placeholder="Toute information utile pour le suivi..."></textarea>
              </label>
            </div>
          </fieldset>

          <p *ngIf="submitted && form.invalid" class="rounded-lg bg-coral-50 p-3 text-sm font-bold text-coral-700">
            Veuillez corriger les champs en erreur avant de continuer.
          </p>

          <p *ngIf="errorMessage" class="rounded-lg bg-coral-50 p-3 text-sm font-bold text-coral-700">
            {{ errorMessage }}
          </p>

          <button type="submit"
                  class="h-12 w-full rounded-lg bg-ink-900 text-base font-black text-white shadow-soft transition hover:bg-ink-800">
            Créer mon compte
          </button>

          <p class="text-center text-sm font-semibold text-ink-600">
            Déjà un compte ?
            <a routerLink="/login" class="font-black text-mint-700 hover:text-mint-900">Se connecter</a>
          </p>
        </form>
      </main>
    </div>
  `
})
export class RegisterPageComponent {
  readonly form = new FormGroup({
    guardian: new FormGroup({
      firstName: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
      lastName: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
      email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
      confirmEmail: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
      password: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(6)] }),
      confirmPassword: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
      phone: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
      isParent: new FormControl<boolean>(true, { nonNullable: true }),
      relationship: new FormControl('', { nonNullable: true })
    }, {
      validators: [matchValidator('email', 'confirmEmail'), matchValidator('password', 'confirmPassword')]
    }),
    child: new FormGroup({
      firstName: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
      lastName: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
      birthDate: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
      gender: new FormControl('', { nonNullable: true }),
      weight: new FormControl('', { nonNullable: true }),
      height: new FormControl('', { nonNullable: true }),
      condition: new FormControl('', { nonNullable: true }),
      communication: new FormControl('aucune', { nonNullable: true }),
      allergies: new FormControl('', { nonNullable: true }),
      medications: new FormControl('', { nonNullable: true }),
      specialNeeds: new FormControl('', { nonNullable: true }),
      doctorName: new FormControl('', { nonNullable: true }),
      doctorPhone: new FormControl('', { nonNullable: true }),
      medicalNotes: new FormControl('', { nonNullable: true })
    })
  });

  submitted = false;
  errorMessage = '';

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router
  ) {}

  isInvalid(path: string): boolean {
    const control = this.form.get(path);
    return !!control && control.invalid && (control.touched || this.submitted);
  }

  hasGroupError(error: string): boolean {
    const group = this.form.controls.guardian;
    return group.hasError(error) && (group.touched || this.submitted);
  }

  register(): void {
    this.submitted = true;
    this.errorMessage = '';
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      return;
    }

    const { guardian, child } = this.form.getRawValue();
    const payload: RegisterPayload = {
      guardian: {
        firstName: guardian.firstName,
        lastName: guardian.lastName,
        email: guardian.email,
        password: guardian.password,
        phone: guardian.phone,
        isParent: guardian.isParent,
        relationship: guardian.isParent ? undefined : guardian.relationship || undefined
      },
      child: {
        firstName: child.firstName,
        lastName: child.lastName,
        birthDate: child.birthDate,
        gender: GENDER_TO_API[child.gender] ?? undefined,
        weight: child.weight ? Number(child.weight) : undefined,
        height: child.height ? Number(child.height) : undefined,
        condition: child.condition || undefined,
        communication: COMMUNICATION_TO_API[child.communication] ?? 'AUCUNE',
        allergies: child.allergies || undefined,
        medications: child.medications || undefined,
        specialNeeds: child.specialNeeds || undefined,
        doctorName: child.doctorName || undefined,
        doctorPhone: child.doctorPhone || undefined,
        medicalNotes: child.medicalNotes || undefined
      }
    };

    this.auth.register(payload).subscribe({
      next: () => this.router.navigateByUrl('/dashboard'),
      error: (error) => {
        if (error.status === 409) {
          this.errorMessage = 'Un compte existe déjà avec cet email.';
        } else if (error.status === 0) {
          this.errorMessage = 'Le serveur est indisponible. Vérifiez que le backend est démarré.';
        } else {
          this.errorMessage = 'Une erreur est survenue lors de la création du compte.';
        }
      }
    });
  }
}
