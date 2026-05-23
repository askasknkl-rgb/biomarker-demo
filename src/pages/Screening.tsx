/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useScreening } from '../context/ScreeningContext';
import { Check, ClipboardList, Upload, HelpCircle, Eye } from 'lucide-react';
import PersonalDetailsForm from '../components/screening/PersonalDetailsForm';
import BiomarkerUpload from '../components/screening/BiomarkerUpload';
import Questionnaire from '../components/screening/Questionnaire';
import ReviewAndSubmit from '../components/screening/ReviewAndSubmit';
import LoadingAnalysis from '../components/screening/LoadingAnalysis';

const steps = [
  { id: 1, name: 'Personal', icon: ClipboardList },
  { id: 2, name: 'Biomarkers', icon: Upload },
  { id: 3, name: 'Behavioral', icon: HelpCircle },
  { id: 4, name: 'Review', icon: Eye },
];

export default function Screening() {
  const { currentStep } = useScreening();
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  if (isAnalyzing) {
    return <LoadingAnalysis />;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Progress Bar */}
      <div className="mb-12">
        <div className="flex justify-between items-center relative">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/5 -translate-y-1/2 z-0" />
          <div 
            className="absolute top-1/2 left-0 h-0.5 bg-primary -translate-y-1/2 z-0 transition-all duration-500" 
            style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
          />
          
          {steps.map((step) => {
            const isActive = currentStep >= step.id;
            const isCompleted = currentStep > step.id;
            
            return (
              <div key={step.id} className="relative z-10 flex flex-col items-center gap-3">
                <div 
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 glass ${
                    isActive ? 'border-primary shadow-[0_0_20px_rgba(var(--color-primary),0.3)]' : 'border-white/5 opacity-50'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-6 h-6 text-primary" />
                  ) : (
                    <step.icon className={`w-6 h-6 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
                  )}
                </div>
                <span className={`text-xs font-bold uppercase tracking-widest ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
                  {step.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Content */}
      <div className="min-h-[500px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {currentStep === 1 && <PersonalDetailsForm />}
            {currentStep === 2 && <BiomarkerUpload />}
            {currentStep === 3 && <Questionnaire />}
            {currentStep === 4 && <ReviewAndSubmit onAnalyze={() => setIsAnalyzing(true)} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
