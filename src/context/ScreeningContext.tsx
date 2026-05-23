/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ScreeningData, PersonalDetails, QuestionnaireData, Biomarkers } from '../types';

interface ScreeningContextType {
  data: ScreeningData;
  setPersonalDetails: (details: PersonalDetails) => void;
  setQuestionnaire: (q: QuestionnaireData) => void;
  setBiomarkers: (b: Biomarkers) => void;
  currentStep: number;
  nextStep: () => void;
  prevStep: () => void;
  reset: () => void;
}

const initialData: ScreeningData = {
  personalDetails: {
    fullName: '',
    age: 0,
    gender: 'male',
    height: 0,
    weight: 0,
    bloodGroup: '',
    foodPreference: 'vegetarian',
    smoking: 'never',
    alcohol: 'never',
    exercise: 'none',
  },
  questionnaire: {
    sleepHours: 7,
    sleepQuality: 3,
    waterIntake: 2,
    fatigue: false,
    dizziness: false,
    hairFall: false,
    paleSkin: false,
    weakness: false,
    headache: false,
    ironRichFoodFreq: 3,
    junkFoodFreq: 2,
    stressLevel: 3,
    screenTime: 5,
  },
  biomarkers: {
    faceImage: null,
    nailImage: null,
    eyeImage: null,
  },
};

const ScreeningContext = createContext<ScreeningContextType | undefined>(undefined);

export function ScreeningProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<ScreeningData>(initialData);
  const [currentStep, setCurrentStep] = useState(1);

  const setPersonalDetails = (details: PersonalDetails) => {
    setData(prev => ({ ...prev, personalDetails: details }));
  };

  const setQuestionnaire = (q: QuestionnaireData) => {
    setData(prev => ({ ...prev, questionnaire: q }));
  };

  const setBiomarkers = (b: Biomarkers) => {
    setData(prev => ({ ...prev, biomarkers: b }));
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));
  const reset = () => {
    setData(initialData);
    setCurrentStep(1);
  };

  return (
    <ScreeningContext.Provider 
      value={{ 
        data, 
        setPersonalDetails, 
        setQuestionnaire, 
        setBiomarkers, 
        currentStep, 
        nextStep, 
        prevStep, 
        reset 
      }}
    >
      {children}
    </ScreeningContext.Provider>
  );
}

export function useScreening() {
  const context = useContext(ScreeningContext);
  if (context === undefined) {
    throw new Error('useScreening must be used within a ScreeningProvider');
  }
  return context;
}
