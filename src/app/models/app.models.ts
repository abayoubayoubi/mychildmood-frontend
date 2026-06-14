// ----- Types API (alignés sur les DTOs du backend NestJS) -----

export interface ApiChild {
  id: string;
  firstName: string;
  lastName: string;
  birthDate: string;
  gender: string | null;
  weight: number | null;
  height: number | null;
  condition: string | null;
  communication: string;
  allergies: string | null;
  medications: string | null;
  specialNeeds: string | null;
  doctorName: string | null;
  doctorPhone: string | null;
  medicalNotes: string | null;
  guardianId: string;
  createdAt: string;
  updatedAt: string;
}

export interface GuardianProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  isParent: boolean;
  relationship: string | null;
  createdAt: string;
  updatedAt: string;
  children: ApiChild[];
}

export interface AuthResponse {
  accessToken: string;
  guardian: GuardianProfile;
}

export interface ApiDailyEntry {
  id: string;
  childId: string;
  recordedById: string;
  date: string;
  mood: string;
  pain: number;
  temperature: number | null;
  sleep: string;
  appetite: string;
  medicationTaken: boolean;
  behavior: string;
  notes: string | null;
  symptoms: string | null;
  vomiting: boolean;
  cough: boolean;
  unusualFatigue: boolean;
  observationTime: string | null;
  measurements: string | null;
}

export interface RegisterPayload {
  guardian: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    phone: string;
    isParent: boolean;
    relationship?: string;
  };
  child: {
    firstName: string;
    lastName: string;
    birthDate: string;
    gender?: string;
    weight?: number;
    height?: number;
    condition?: string;
    communication?: string;
    allergies?: string;
    medications?: string;
    specialNeeds?: string;
    doctorName?: string;
    doctorPhone?: string;
    medicalNotes?: string;
  };
}

// ----- Modèle d'affichage (utilisé par les composants, valeurs en français) -----

export interface DailyEntry {
  id: string;
  date: string;
  mood: string;       // libellé : 'Bien', 'Normal'...
  moodIcon: string;   // nom d'icône : 'face-smile'...
  pain: number;
  temperature: number | null;
  sleep: string;      // 'bon' | 'moyen' | 'mauvais'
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

export interface MoodOption {
  icon: string;
  label: string;
  apiValue: string;
}

export const MOOD_OPTIONS: MoodOption[] = [
  { icon: 'face-smile', label: 'Bien', apiValue: 'BIEN' },
  { icon: 'face-neutral', label: 'Normal', apiValue: 'NORMAL' },
  { icon: 'face-tired', label: 'Fatigué', apiValue: 'FATIGUE' },
  { icon: 'face-sad', label: 'Triste', apiValue: 'TRISTE' },
  { icon: 'face-angry', label: 'Agité', apiValue: 'AGITE' },
  { icon: 'face-sleepy', label: 'Somnolent', apiValue: 'SOMNOLENT' }
];

// ----- Mappings français <-> enums backend -----

export const SLEEP_TO_API: Record<string, string> = {
  bon: 'BON', moyen: 'MOYEN', mauvais: 'MAUVAIS'
};

export const APPETITE_TO_API: Record<string, string> = {
  bon: 'BON', moyen: 'MOYEN', faible: 'FAIBLE', refus: 'REFUS'
};

export const BEHAVIOR_TO_API: Record<string, string> = {
  calme: 'CALME', pleurs: 'PLEURS', crise: 'CRISE', agitation: 'AGITATION', isolement: 'ISOLEMENT'
};

export const COMMUNICATION_TO_API: Record<string, string> = {
  'aucune': 'AUCUNE',
  'difficulte-a-parler': 'DIFFICULTE_A_PARLER',
  'ne-parle-pas': 'NE_PARLE_PAS',
  'gestes': 'GESTES',
  'autre': 'AUTRE'
};

export const GENDER_TO_API: Record<string, string> = {
  fille: 'FILLE', garcon: 'GARCON', autre: 'AUTRE'
};

export function fromApiEnum(map: Record<string, string>, apiValue: string): string {
  const found = Object.entries(map).find(([, value]) => value === apiValue);
  return found ? found[0] : apiValue.toLowerCase();
}

export function moodFromApi(apiValue: string): MoodOption {
  return MOOD_OPTIONS.find(option => option.apiValue === apiValue)
    ?? { icon: 'face-neutral', label: apiValue, apiValue };
}
