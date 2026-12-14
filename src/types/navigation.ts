export type ClinicSlug =
  | 'lifting'
  | 'skinbooster'
  | 'pigment'
  | 'acne-scar'
  | 'petit'
  | 'laser-body';

export type PageRoute =
  | { page: 'home' }
  | { page: 'story' }
  | { page: 'clinic'; slug: ClinicSlug }
  | { page: 'pricing' }
  | { page: 'branches'; branchId?: string }
  | { page: 'support' }
  | { page: 'reservation'; preselectedClinic?: ClinicSlug; preselectedBranch?: string };

export type LanguageCode = 'KOR' | 'ENG' | '日本語' | '中文';

export interface AiConsultResult {
  suspectedConcern: {
    title: string;
    summary: string;
    careTips: string[];
  };
  recommendations: {
    clinicSlug: ClinicSlug;
    clinicName: string;
    treatmentName: string;
    reason: string;
    expectedBenefit: string;
  }[];
  disclaimer: string;
}

export interface ReservationRecord {
  id: string;
  name: string;
  phone: string;
  branch: string;
  clinicName: string;
  date: string;
  time: string;
  memo: string;
  createdAt: string;
}
