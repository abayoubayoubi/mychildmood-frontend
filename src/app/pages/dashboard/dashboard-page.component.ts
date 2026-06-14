import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';

import { ApiChild, DailyEntry, GuardianProfile, MOOD_OPTIONS } from '../../models/app.models';
import { AuthService } from '../../services/auth.service';
import { DailyEntryService } from '../../services/daily-entry.service';

@Component({
  selector: 'app-dashboard-page',
  template: `
    <section class="space-y-6">

      <p *ngIf="errorMessage" class="rounded-lg bg-coral-50 p-4 text-sm font-bold text-coral-700">
        {{ errorMessage }}
      </p>

      <!-- Bienvenue + infos enfant -->
      <div class="rounded-2xl bg-white p-6 shadow-soft sm:p-8">
        <div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center">
          <div>
            <p class="text-sm font-black uppercase tracking-wide text-mint-700">Tableau de bord</p>
            <h1 class="mt-2 text-3xl font-black leading-tight text-ink-900">
              Bienvenue, {{ guardianName }}
            </h1>
            <p class="mt-3 max-w-2xl text-base font-semibold leading-7 text-ink-600">
              Voici le suivi quotidien de {{ childFirstName }}. Pensez à enregistrer l'état du jour.
            </p>
            <a routerLink="/daily-entry"
               class="mt-5 inline-flex h-12 items-center rounded-lg bg-ink-900 px-6 text-base font-black text-white shadow-soft transition hover:bg-ink-800">
              Enregistrer l'état du jour
            </a>
          </div>

          <article *ngIf="child" class="rounded-xl bg-mint-100 p-5">
            <p class="text-sm font-black uppercase tracking-wide text-mint-900">Profil de l'enfant</p>
            <p class="mt-3 text-2xl font-black text-ink-900">
              {{ child.firstName }} {{ child.lastName }}
            </p>
            <dl class="mt-3 space-y-1 text-sm font-semibold text-ink-700">
              <div *ngIf="child.birthDate"><dt class="inline font-black">Né(e) le :</dt> <dd class="inline">{{ child.birthDate | date:'dd/MM/yyyy' }}</dd></div>
              <div *ngIf="child.condition"><dt class="inline font-black">Condition :</dt> <dd class="inline">{{ child.condition }}</dd></div>
              <div *ngIf="child.allergies"><dt class="inline font-black">Allergies :</dt> <dd class="inline">{{ child.allergies }}</dd></div>
              <div *ngIf="child.medications"><dt class="inline font-black">Traitements :</dt> <dd class="inline">{{ child.medications }}</dd></div>
              <div *ngIf="child.doctorName"><dt class="inline font-black">Médecin :</dt> <dd class="inline">{{ child.doctorName }} {{ child.doctorPhone ? '(' + child.doctorPhone + ')' : '' }}</dd></div>
            </dl>
          </article>
        </div>
      </div>

      <!-- Cartes de résumé -->
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <article class="surface-card p-5">
          <div class="flex items-center justify-between">
            <p class="text-sm font-black text-ink-500">Dernière humeur</p>
            <app-icon [name]="latestMoodIcon" class="h-6 w-6 text-mint-700"></app-icon>
          </div>
          <p class="mt-3 text-2xl font-black text-ink-900">{{ latest ? latest.mood : '—' }}</p>
        </article>
        <article class="surface-card p-5">
          <div class="flex items-center justify-between">
            <p class="text-sm font-black text-ink-500">Dernière température</p>
            <app-icon name="thermometer" class="h-6 w-6 text-coral-700"></app-icon>
          </div>
          <p class="mt-3 text-2xl font-black text-ink-900">{{ latest && latest.temperature !== null ? (latest.temperature + ' °C') : '—' }}</p>
        </article>
        <article class="surface-card p-5">
          <div class="flex items-center justify-between">
            <p class="text-sm font-black text-ink-500">Dernière douleur</p>
            <app-icon name="activity" class="h-6 w-6 text-sky-700"></app-icon>
          </div>
          <p class="mt-3 text-2xl font-black" [ngClass]="painColor">{{ latest ? latest.pain + ' / 10' : '—' }}</p>
        </article>
        <article class="surface-card p-5">
          <div class="flex items-center justify-between">
            <p class="text-sm font-black text-ink-500">Dernier sommeil</p>
            <app-icon name="moon" class="h-6 w-6 text-lavender-500"></app-icon>
          </div>
          <p class="mt-3 text-2xl font-black capitalize text-ink-900">{{ latest ? latest.sleep : '—' }}</p>
        </article>
        <article class="surface-card p-5">
          <div class="flex items-center justify-between">
            <p class="text-sm font-black text-ink-500">Dernier médicament</p>
            <app-icon name="pill" class="h-6 w-6 text-mint-700"></app-icon>
          </div>
          <p class="mt-3 text-2xl font-black" [ngClass]="latest && latest.medicationTaken ? 'text-mint-700' : 'text-ink-900'">
            {{ latest ? (latest.medicationTaken ? 'Pris' : 'Non pris') : '—' }}
          </p>
        </article>
      </div>

      <!-- Historique -->
      <div class="surface-card p-5 sm:p-6">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 class="text-2xl font-black text-ink-900">Historique des états</h2>
          <span class="rounded-lg bg-mint-100 px-3 py-1 text-sm font-black text-mint-900">
            {{ entries.length }} enregistrement(s)
          </span>
        </div>

        <p *ngIf="!loading && entries.length === 0" class="mt-6 rounded-lg bg-mint-50 p-6 text-center text-base font-semibold text-ink-600">
          Aucun état enregistré pour le moment.
          <a routerLink="/daily-entry" class="font-black text-mint-700 hover:text-mint-900">Enregistrer le premier état</a>
        </p>

        <div *ngIf="entries.length > 0" class="mt-5 overflow-x-auto">
          <table class="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr class="border-b border-mint-100 text-xs font-black uppercase tracking-wide text-ink-500">
                <th class="px-3 py-3">Date</th>
                <th class="px-3 py-3">Humeur</th>
                <th class="px-3 py-3">Douleur</th>
                <th class="px-3 py-3">Température</th>
                <th class="px-3 py-3">Sommeil</th>
                <th class="px-3 py-3">Note</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let entry of entries" class="border-b border-mint-50 font-semibold text-ink-700">
                <td class="px-3 py-3 whitespace-nowrap">{{ entry.date | date:'dd/MM/yyyy HH:mm' }}</td>
                <td class="px-3 py-3 whitespace-nowrap">
                  <span class="inline-flex items-center gap-2">
                    <app-icon [name]="iconFor(entry)" class="h-5 w-5 text-mint-700"></app-icon>
                    {{ entry.mood }}
                  </span>
                </td>
                <td class="px-3 py-3">{{ entry.pain }} / 10</td>
                <td class="px-3 py-3">{{ entry.temperature !== null ? (entry.temperature + ' °C') : '—' }}</td>
                <td class="px-3 py-3 capitalize">{{ entry.sleep }}</td>
                <td class="max-w-[260px] px-3 py-3">{{ entry.notes || '—' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `
})
export class DashboardPageComponent implements OnInit {
  guardian: GuardianProfile | null = null;
  child: ApiChild | null = null;
  entries: DailyEntry[] = [];
  latest: DailyEntry | null = null;
  loading = true;
  errorMessage = '';

  constructor(
    private readonly auth: AuthService,
    private readonly entryService: DailyEntryService
  ) {}

  ngOnInit(): void {
    this.auth.getCurrentUser().subscribe({
      next: (guardian) => {
        this.guardian = guardian;
        this.child = guardian.children.length > 0 ? guardian.children[0] : null;
        if (this.child) {
          this.loadEntries(this.child.id);
        } else {
          this.loading = false;
        }
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error.status === 0
          ? 'Le serveur est indisponible. Vérifiez que le backend est démarré.'
          : 'Impossible de charger vos informations.';
      }
    });
  }

  private loadEntries(childId: string): void {
    forkJoin({
      entries: this.entryService.getEntries(childId),
      latest: this.entryService.getLatestEntry(childId)
    }).subscribe({
      next: ({ entries, latest }) => {
        this.entries = entries;
        this.latest = latest;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Impossible de charger l’historique des états.';
      }
    });
  }

  get guardianName(): string {
    return this.guardian ? `${this.guardian.firstName} ${this.guardian.lastName}` : '';
  }

  get childFirstName(): string {
    return this.child ? this.child.firstName : 'votre enfant';
  }

  get latestMoodIcon(): any {
    return this.latest ? this.iconFor(this.latest) : 'face-neutral';
  }

  iconFor(entry: DailyEntry): any {
    return entry.moodIcon || MOOD_OPTIONS.find(option => option.label === entry.mood)?.icon || 'face-neutral';
  }

  get painColor(): string {
    if (!this.latest) {
      return 'text-ink-900';
    }
    if (this.latest.pain >= 7) {
      return 'text-coral-700';
    }
    if (this.latest.pain >= 4) {
      return 'text-sun-900';
    }
    return 'text-mint-700';
  }
}
