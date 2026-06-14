import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { MOOD_OPTIONS, MoodOption } from '../../models/app.models';
import { AuthService } from '../../services/auth.service';
import { DailyEntryService } from '../../services/daily-entry.service';

@Component({
  selector: 'app-daily-entry-page',
  template: `
    <div class="flex justify-center">
      <main class="w-full max-w-3xl rounded-2xl bg-white p-6 shadow-soft sm:p-8">
        <p class="text-sm font-black uppercase tracking-wide text-mint-700">État quotidien</p>
        <h1 class="mt-2 text-2xl font-black text-ink-900">Comment va l'enfant aujourd'hui ?</h1>
        <p class="mt-2 text-sm font-semibold leading-6 text-ink-600">
          Enregistrez rapidement l'état du jour. Les champs détaillés sont optionnels.
        </p>

        <form class="mt-8 space-y-8" [formGroup]="form" (ngSubmit)="save()" novalidate>

          <!-- Humeur -->
          <div>
            <span class="text-sm font-black text-ink-900">Humeur</span>
            <div class="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-6" role="group" aria-label="Choisir une humeur">
              <button *ngFor="let option of moods" type="button"
                      class="flex min-h-[88px] flex-col items-center justify-center gap-1 rounded-xl border-2 p-3 transition hover:-translate-y-0.5 hover:shadow-lift"
                      [ngClass]="selectedMood?.label === option.label
                        ? 'border-ink-900 bg-mint-100 shadow-lift'
                        : 'border-mint-100 bg-white shadow-soft'"
                      [attr.aria-pressed]="selectedMood?.label === option.label"
                      (click)="selectedMood = option">
                <app-icon [name]="$any(option.icon)" class="h-8 w-8"
                          [ngClass]="selectedMood?.label === option.label ? 'text-mint-700' : 'text-ink-500'"></app-icon>
                <span class="text-xs font-black text-ink-800">{{ option.label }}</span>
              </button>
            </div>
            <span *ngIf="submitted && !selectedMood" class="error-text">Veuillez choisir une humeur.</span>
          </div>

          <!-- Douleur -->
          <div>
            <div class="flex items-center justify-between">
              <span class="text-sm font-black text-ink-900">Niveau de douleur</span>
              <span class="rounded-lg px-3 py-1 text-sm font-black"
                    [ngClass]="pain >= 7 ? 'bg-coral-100 text-coral-800' : pain >= 4 ? 'bg-sun-100 text-sun-900' : 'bg-mint-100 text-mint-900'">
                {{ pain }} / 10
              </span>
            </div>
            <input class="mt-3 w-full accent-mint-500" type="range" min="0" max="10" step="1" formControlName="pain"
                   aria-label="Niveau de douleur de 0 à 10">
            <div class="mt-1 flex justify-between text-xs font-bold text-ink-400">
              <span>0 — Aucune</span><span>10 — Très forte</span>
            </div>
          </div>

          <!-- Température -->
          <label class="block">
            <span class="text-sm font-black text-ink-900">Température (°C)</span>
            <input class="input-field max-w-[200px]" type="number" step="0.1" min="30" max="45"
                   formControlName="temperature" placeholder="Ex. : 37.2">
          </label>

          <!-- Sommeil -->
          <div>
            <span class="text-sm font-black text-ink-900">Sommeil</span>
            <div class="mt-3 flex flex-wrap gap-3">
              <label *ngFor="let option of sleepOptions" class="choice-chip">
                <input type="radio" [value]="option" formControlName="sleep" class="h-4 w-4 text-mint-600">
                <span class="capitalize">{{ option }}</span>
              </label>
            </div>
          </div>

          <!-- Appétit -->
          <div>
            <span class="text-sm font-black text-ink-900">Appétit</span>
            <div class="mt-3 flex flex-wrap gap-3">
              <label *ngFor="let option of appetiteOptions" class="choice-chip">
                <input type="radio" [value]="option" formControlName="appetite" class="h-4 w-4 text-mint-600">
                <span class="capitalize">{{ option }}</span>
              </label>
            </div>
          </div>

          <!-- Médicament -->
          <div>
            <span class="text-sm font-black text-ink-900">Médicament pris</span>
            <div class="mt-3 flex gap-3">
              <label class="choice-chip">
                <input type="radio" [value]="true" formControlName="medicationTaken" class="h-4 w-4 text-mint-600"> Oui
              </label>
              <label class="choice-chip">
                <input type="radio" [value]="false" formControlName="medicationTaken" class="h-4 w-4 text-mint-600"> Non
              </label>
            </div>
          </div>

          <!-- Comportement -->
          <div>
            <span class="text-sm font-black text-ink-900">Comportement</span>
            <div class="mt-3 flex flex-wrap gap-3">
              <label *ngFor="let option of behaviorOptions" class="choice-chip">
                <input type="radio" [value]="option" formControlName="behavior" class="h-4 w-4 text-mint-600">
                <span class="capitalize">{{ option }}</span>
              </label>
            </div>
          </div>

          <!-- Notes -->
          <label class="block">
            <span class="text-sm font-black text-ink-900">Notes du parent</span>
            <textarea class="input-field min-h-[100px] py-3" formControlName="notes"
                      placeholder="Observations, contexte, ressenti..."></textarea>
          </label>

          <!-- Plus d'informations -->
          <div>
            <button type="button" (click)="showMore = !showMore"
                    class="flex items-center gap-2 rounded-lg border-2 border-mint-200 bg-mint-50 px-4 py-2 text-sm font-black text-mint-900 transition hover:bg-mint-100"
                    [attr.aria-expanded]="showMore">
              <app-icon [name]="showMore ? 'chevron-down' : 'chevron-right'" class="h-4 w-4"></app-icon>
              Plus d'informations
            </button>

            <div *ngIf="showMore" class="mt-5 space-y-5 rounded-xl border border-mint-100 bg-mint-50/50 p-5">
              <label class="block">
                <span class="text-sm font-black text-ink-900">Symptômes observés</span>
                <input class="input-field" type="text" formControlName="symptoms" placeholder="Ex. : maux de tête, boutons...">
              </label>

              <div class="grid gap-4 sm:grid-cols-3">
                <div>
                  <span class="text-sm font-black text-ink-900">Vomissement</span>
                  <div class="mt-2 flex gap-3">
                    <label class="choice-chip"><input type="radio" [value]="true" formControlName="vomiting" class="h-4 w-4 text-mint-600"> Oui</label>
                    <label class="choice-chip"><input type="radio" [value]="false" formControlName="vomiting" class="h-4 w-4 text-mint-600"> Non</label>
                  </div>
                </div>
                <div>
                  <span class="text-sm font-black text-ink-900">Toux</span>
                  <div class="mt-2 flex gap-3">
                    <label class="choice-chip"><input type="radio" [value]="true" formControlName="cough" class="h-4 w-4 text-mint-600"> Oui</label>
                    <label class="choice-chip"><input type="radio" [value]="false" formControlName="cough" class="h-4 w-4 text-mint-600"> Non</label>
                  </div>
                </div>
                <div>
                  <span class="text-sm font-black text-ink-900">Fatigue inhabituelle</span>
                  <div class="mt-2 flex gap-3">
                    <label class="choice-chip"><input type="radio" [value]="true" formControlName="unusualFatigue" class="h-4 w-4 text-mint-600"> Oui</label>
                    <label class="choice-chip"><input type="radio" [value]="false" formControlName="unusualFatigue" class="h-4 w-4 text-mint-600"> Non</label>
                  </div>
                </div>
              </div>

              <label class="block">
                <span class="text-sm font-black text-ink-900">Heure de l'observation</span>
                <input class="input-field max-w-[200px]" type="time" formControlName="observationTime">
              </label>

              <label class="block">
                <span class="text-sm font-black text-ink-900">Analyse ou mesure spécifique</span>
                <input class="input-field" type="text" formControlName="measurements"
                       placeholder="Ex. : glycémie 1,1 g/L, saturation 97 %...">
              </label>
            </div>
          </div>

          <p *ngIf="errorMessage" class="rounded-lg bg-coral-50 p-3 text-sm font-bold text-coral-700">
            {{ errorMessage }}
          </p>

          <button type="submit" [disabled]="saving"
                  class="h-12 w-full rounded-lg bg-ink-900 text-base font-black text-white shadow-soft transition hover:bg-ink-800 disabled:opacity-60">
            {{ saving ? 'Enregistrement...' : 'Enregistrer' }}
          </button>
        </form>
      </main>
    </div>
  `
})
export class DailyEntryPageComponent implements OnInit {
  readonly moods = MOOD_OPTIONS;
  readonly sleepOptions = ['bon', 'moyen', 'mauvais'];
  readonly appetiteOptions = ['bon', 'moyen', 'faible', 'refus'];
  readonly behaviorOptions = ['calme', 'pleurs', 'crise', 'agitation', 'isolement'];

  selectedMood: MoodOption | null = null;
  showMore = false;
  submitted = false;
  saving = false;
  errorMessage = '';
  private childId: string | null = null;

  readonly form = new FormGroup({
    pain: new FormControl(0, { nonNullable: true, validators: [Validators.min(0), Validators.max(10)] }),
    temperature: new FormControl<number | null>(null),
    sleep: new FormControl('bon', { nonNullable: true }),
    appetite: new FormControl('bon', { nonNullable: true }),
    medicationTaken: new FormControl<boolean>(false, { nonNullable: true }),
    behavior: new FormControl('calme', { nonNullable: true }),
    notes: new FormControl('', { nonNullable: true }),
    symptoms: new FormControl('', { nonNullable: true }),
    vomiting: new FormControl<boolean>(false, { nonNullable: true }),
    cough: new FormControl<boolean>(false, { nonNullable: true }),
    unusualFatigue: new FormControl<boolean>(false, { nonNullable: true }),
    observationTime: new FormControl('', { nonNullable: true }),
    measurements: new FormControl('', { nonNullable: true })
  });

  constructor(
    private readonly auth: AuthService,
    private readonly entryService: DailyEntryService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.auth.getCurrentUser().subscribe({
      next: (guardian) => {
        this.childId = guardian.children.length > 0 ? guardian.children[0].id : null;
      },
      error: () => {
        this.errorMessage = 'Impossible de charger le profil de l’enfant.';
      }
    });
  }

  get pain(): number {
    return this.form.controls.pain.value;
  }

  save(): void {
    this.submitted = true;
    this.errorMessage = '';
    if (!this.selectedMood || this.form.invalid) {
      return;
    }
    if (!this.childId) {
      this.errorMessage = 'Profil de l’enfant introuvable. Veuillez vous reconnecter.';
      return;
    }

    const value = this.form.getRawValue();
    this.saving = true;
    this.entryService.createEntry(this.childId, {
      moodApiValue: this.selectedMood.apiValue,
      pain: Number(value.pain),
      temperature: value.temperature !== null && value.temperature !== undefined ? Number(value.temperature) : null,
      sleep: value.sleep,
      appetite: value.appetite,
      medicationTaken: value.medicationTaken,
      behavior: value.behavior,
      notes: value.notes,
      symptoms: value.symptoms,
      vomiting: value.vomiting,
      cough: value.cough,
      unusualFatigue: value.unusualFatigue,
      observationTime: value.observationTime,
      measurements: value.measurements
    }).subscribe({
      next: () => this.router.navigateByUrl('/dashboard'),
      error: (error) => {
        this.saving = false;
        this.errorMessage = error.status === 0
          ? 'Le serveur est indisponible. Vérifiez que le backend est démarré.'
          : 'L’enregistrement a échoué. Veuillez réessayer.';
      }
    });
  }
}
