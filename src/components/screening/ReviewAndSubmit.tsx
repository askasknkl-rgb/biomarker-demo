/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useScreening } from '@/context/ScreeningContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Play, User, Image as ImageIcon, ClipboardList, CheckCircle } from 'lucide-react';

export default function ReviewAndSubmit({ onAnalyze }: { onAnalyze: () => void }) {
  const { data, prevStep } = useScreening();
  const { personalDetails, biomarkers, questionnaire } = data;

  return (
    <div className="space-y-8">
      <div className="mb-8">
        <h2 className="text-3xl font-heading font-bold mb-2">Review & Submit</h2>
        <p className="text-muted-foreground">Verify your information before initiating the multimodal AI analysis.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Summary */}
        <Card className="glass p-6 border-white/5 space-y-4">
          <div className="flex items-center gap-2 text-primary">
            <User className="w-5 h-5" />
            <h3 className="font-bold">Profile Summary</h3>
          </div>
          <div className="grid grid-cols-2 gap-y-3 text-sm">
            <div className="text-muted-foreground">Name:</div>
            <div className="font-medium">{personalDetails.fullName}</div>
            <div className="text-muted-foreground">Age / Gender:</div>
            <div className="font-medium">{personalDetails.age} / {personalDetails.gender}</div>
            <div className="text-muted-foreground">Vitals:</div>
            <div className="font-medium">{personalDetails.height}cm, {personalDetails.weight}kg</div>
            <div className="text-muted-foreground">Preferences:</div>
            <div className="font-medium capitalize">{personalDetails.foodPreference}</div>
          </div>
        </Card>

        {/* Biomarker Status */}
        <Card className="glass p-6 border-white/5 space-y-4">
          <div className="flex items-center gap-2 text-cyan-400">
            <ImageIcon className="w-5 h-5" />
            <h3 className="font-bold">Biomarkers</h3>
          </div>
          <div className="space-y-3">
             {[
               { label: 'Face Image', uploaded: !!biomarkers.faceImage },
               { label: 'Nail Image', uploaded: !!biomarkers.nailImage },
               { label: 'Eye Image', uploaded: !!biomarkers.eyeImage },
             ].map(item => (
               <div key={item.label} className="flex items-center justify-between text-sm">
                 <span className="text-muted-foreground">{item.label}</span>
                 <span className={item.uploaded ? 'text-green-400 flex items-center gap-1 font-medium' : 'text-muted-foreground italic'}>
                   {item.uploaded ? <><CheckCircle className="w-3 h-3" /> Uploaded</> : 'Not provided'}
                 </span>
               </div>
             ))}
          </div>
        </Card>

        {/* Behavioral Summary */}
        <Card className="glass p-6 border-white/5 space-y-4 lg:col-span-2">
          <div className="flex items-center gap-2 text-purple-400">
            <ClipboardList className="w-5 h-5" />
            <h3 className="font-bold">Behavioral Insights</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
            <div>
              <div className="text-muted-foreground mb-1">Sleep Quality</div>
              <div className="font-medium">{questionnaire.sleepHours}h / week</div>
            </div>
            <div>
              <div className="text-muted-foreground mb-1">Hydration</div>
              <div className="font-medium">{questionnaire.waterIntake}L / day</div>
            </div>
            <div>
               <div className="text-muted-foreground mb-1">Stress level</div>
               <div className="font-medium">{questionnaire.stressLevel}/5</div>
            </div>
            <div>
              <div className="text-muted-foreground mb-1">Symptoms</div>
              <div className="font-medium text-primary">
                {Object.entries(questionnaire)
                  .filter(([k, v]) => typeof v === 'boolean' && v)
                  .map(([k]) => k.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()))
                  .join(', ') || 'None reported'}
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-6 flex flex-col gap-2">
        <span className="font-bold text-yellow-500 flex items-center gap-2">
           <ClipboardList className="w-4 h-4" /> Disclaimer
        </span>
        <p className="text-xs text-muted-foreground leading-relaxed">
          The following analysis is based on non-invasive biomarkers and is intended for wellness screening purposes only. It does not replace professional medical diagnosis or clinical blood tests.
        </p>
      </div>

      <div className="flex justify-between pt-8">
        <Button variant="ghost" onClick={prevStep} size="lg" className="px-8 rounded-2xl hover:bg-white/5">
          <ArrowLeft className="mr-2 w-5 h-5" /> Edit Data
        </Button>
        <Button 
          onClick={onAnalyze}
          size="lg" 
          className="px-12 rounded-2xl bg-primary hover:scale-105 transition-all shadow-[0_0_30px_rgba(var(--color-primary),0.4)]"
        >
          <Play className="mr-2 fill-current w-4 h-4" /> Start AI Analysis
        </Button>
      </div>
    </div>
  );
}
