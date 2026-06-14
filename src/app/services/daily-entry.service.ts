import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import {
  ApiDailyEntry,
  APPETITE_TO_API,
  BEHAVIOR_TO_API,
  DailyEntry,
  fromApiEnum,
  moodFromApi,
  SLEEP_TO_API
} from '../models/app.models';

export interface CreateEntryInput {
  moodApiValue: string;
  pain: number;
  temperature: number | null;
  sleep: string;
  appetite: string;
  medicationTaken: boolean;
  behavior: string;
  notes: string;
  symptoms: string;
  vomiting: boolean;
  cough: boolean;
  unusualFatigue: boolean;
  observationTime: string;
  measurements: string;
}

@Injectable({ providedIn: 'root' })
export class DailyEntryService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private readonly http: HttpClient) {}

  createEntry(childId: string, input: CreateEntryInput): Observable<DailyEntry> {
    const dto = {
      mood: input.moodApiValue,
      pain: input.pain,
      temperature: input.temperature ?? undefined,
      sleep: SLEEP_TO_API[input.sleep],
      appetite: APPETITE_TO_API[input.appetite],
      medicationTaken: input.medicationTaken,
      behavior: BEHAVIOR_TO_API[input.behavior],
      notes: input.notes || undefined,
      symptoms: input.symptoms || undefined,
      vomiting: input.vomiting,
      cough: input.cough,
      unusualFatigue: input.unusualFatigue,
      observationTime: input.observationTime || undefined,
      measurements: input.measurements || undefined
    };
    return this.http
      .post<ApiDailyEntry>(`${this.apiUrl}/children/${childId}/entries`, dto)
      .pipe(map(entry => this.toDisplay(entry)));
  }

  getEntries(childId: string): Observable<DailyEntry[]> {
    return this.http
      .get<ApiDailyEntry[]>(`${this.apiUrl}/children/${childId}/entries`)
      .pipe(map(entries => entries.map(entry => this.toDisplay(entry))));
  }

  getLatestEntry(childId: string): Observable<DailyEntry | null> {
    return this.http
      .get<ApiDailyEntry | null>(`${this.apiUrl}/children/${childId}/entries/latest`)
      .pipe(map(entry => (entry ? this.toDisplay(entry) : null)));
  }

  /** Convertit une entrée API (enums) en modèle d'affichage (français). */
  private toDisplay(entry: ApiDailyEntry): DailyEntry {
    const mood = moodFromApi(entry.mood);
    return {
      id: entry.id,
      date: entry.date,
      mood: mood.label,
      moodIcon: mood.icon,
      pain: entry.pain,
      temperature: entry.temperature,
      sleep: fromApiEnum(SLEEP_TO_API, entry.sleep),
      appetite: fromApiEnum(APPETITE_TO_API, entry.appetite),
      medicationTaken: entry.medicationTaken,
      behavior: fromApiEnum(BEHAVIOR_TO_API, entry.behavior),
      notes: entry.notes ?? '',
      symptoms: entry.symptoms ?? '',
      vomiting: entry.vomiting,
      cough: entry.cough,
      unusualFatigue: entry.unusualFatigue,
      observationTime: entry.observationTime ?? '',
      measurements: entry.measurements ?? ''
    };
  }
}
