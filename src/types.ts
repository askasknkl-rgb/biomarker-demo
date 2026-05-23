/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PersonalDetails {
  fullName: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  height: number;
  weight: number;
  bloodGroup: string;
  foodPreference: 'vegetarian' | 'non-vegetarian' | 'vegan';
  smoking: 'never' | 'occasionally' | 'regularly';
  alcohol: 'never' | 'occasionally' | 'regularly';
  exercise: 'none' | '1-2 days' | '3-5 days' | 'daily';
  menstrualCycle?: string;
}

export interface QuestionnaireData {
  sleepHours: number;
  sleepQuality: number;
  waterIntake: number;
  fatigue: boolean;
  dizziness: boolean;
  hairFall: boolean;
  paleSkin: boolean;
  weakness: boolean;
  headache: boolean;
  ironRichFoodFreq: number;
  junkFoodFreq: number;
  stressLevel: number;
  screenTime: number;
}

export interface Biomarkers {
  faceImage: File | null;
  nailImage: File | null;
  eyeImage: File | null;
}

export interface ScreeningData {
  personalDetails: PersonalDetails;
  questionnaire: QuestionnaireData;
  biomarkers: Biomarkers;
}

export interface AnalysisResults {
  ironRisk: 'Low' | 'Moderate' | 'High';
  hydration: 'Low' | 'Normal' | 'Good';
  stress: 'Low' | 'Elevated' | 'High';
  sleep: 'Poor' | 'Average' | 'Good';
  nutrition: 'Poor' | 'Average' | 'Good';
  confidence: number;
  recommendations: string[];
}
