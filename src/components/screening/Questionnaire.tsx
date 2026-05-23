/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useScreening } from '@/context/ScreeningContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowLeft, ArrowRight, Moon, Droplets, Zap, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Questionnaire() {
  const { data, setQuestionnaire, nextStep, prevStep } = useScreening();
  const q = data.questionnaire;

  const handleChange = (key: keyof typeof q, value: any) => {
    setQuestionnaire({ ...q, [key]: value });
  };

  return (
    <div className="space-y-8">
      <div className="mb-8">
        <h2 className="text-3xl font-heading font-bold mb-2">Behavioral Profile</h2>
        <p className="text-muted-foreground">Self-reported symptoms and lifestyle habits provide critical context for visual biomarkers.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Sleep & Hydration */}
        <Card className="glass p-8 border-white/5 space-y-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-blue-500/20">
              <Moon className="w-5 h-5 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold">Vital Habits</h3>
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label>Sleep Duration</Label>
                <span className="text-primary font-bold">{q.sleepHours}h</span>
              </div>
              <Slider 
                value={[q.sleepHours]} 
                onValueChange={(val) => handleChange('sleepHours', Array.isArray(val) ? val[0] : val)} 
                max={12} 
                step={0.5} 
                className="py-4"
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label>Water Intake (Liters)</Label>
                <span className="text-cyan-400 font-bold">{q.waterIntake}L</span>
              </div>
              <Slider 
                value={[q.waterIntake]} 
                onValueChange={(val) => handleChange('waterIntake', Array.isArray(val) ? val[0] : val)} 
                max={6} 
                step={0.25} 
                className="py-4"
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label>Screen Time</Label>
                <span className="text-purple-400 font-bold">{q.screenTime}h</span>
              </div>
              <Slider 
                value={[q.screenTime]} 
                onValueChange={(val) => handleChange('screenTime', Array.isArray(val) ? val[0] : val)} 
                max={16} 
                step={1} 
                className="py-4"
              />
            </div>
          </div>
        </Card>

        {/* Symptoms */}
        <Card className="glass p-8 border-white/5">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-red-500/20">
              <AlertCircle className="w-5 h-5 text-red-400" />
            </div>
            <h3 className="text-xl font-bold">Recent Symptoms</h3>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { id: 'fatigue', label: 'Fatigue' },
              { id: 'dizziness', label: 'Dizziness' },
              { id: 'hairFall', label: 'Hair Fall' },
              { id: 'paleSkin', label: 'Pale Skin' },
              { id: 'weakness', label: 'Weakness' },
              { id: 'headache', label: 'Headaches' },
            ].map((item) => (
              <div 
                key={item.id} 
                onClick={() => handleChange(item.id as any, !q[item.id as keyof typeof q])}
                className={`flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                  q[item.id as keyof typeof q] 
                    ? 'bg-primary/10 border-primary shadow-[0_0_10px_rgba(var(--color-primary),0.2)]' 
                    : 'bg-white/5 border-white/5 hover:border-white/10'
                }`}
              >
                <Checkbox 
                  id={item.id} 
                  checked={!!q[item.id as keyof typeof q]} 
                  onCheckedChange={(val) => handleChange(item.id as any, !!val)} 
                />
                <Label htmlFor={item.id} className="cursor-pointer text-sm">{item.label}</Label>
              </div>
            ))}
          </div>
          
          <div className="mt-12 space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label>Stress Level</Label>
                <span className={`font-bold ${q.stressLevel > 3 ? 'text-orange-400' : 'text-green-400'}`}>{q.stressLevel}/5</span>
              </div>
              <Slider 
                value={[q.stressLevel]} 
                onValueChange={(val) => handleChange('stressLevel', Array.isArray(val) ? val[0] : val)} 
                max={5} 
                step={1} 
                className="py-4"
              />
            </div>
          </div>
        </Card>
      </div>

      <Card className="glass p-8 border-white/5">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-green-500/20">
            <Zap className="w-5 h-5 text-green-400" />
          </div>
          <h3 className="text-xl font-bold">Nutrition Intake (Weekly)</h3>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label>Iron-rich Foods Frequency</Label>
                <span className="text-primary font-bold">{q.ironRichFoodFreq}x / week</span>
              </div>
              <Slider 
                value={[q.ironRichFoodFreq]} 
                onValueChange={(val) => handleChange('ironRichFoodFreq', Array.isArray(val) ? val[0] : val)} 
                max={14} 
                step={1} 
                className="py-4"
              />
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label>Junk Food Frequency</Label>
                <span className="text-red-400 font-bold">{q.junkFoodFreq}x / week</span>
              </div>
              <Slider 
                value={[q.junkFoodFreq]} 
                onValueChange={(val) => handleChange('junkFoodFreq', Array.isArray(val) ? val[0] : val)} 
                max={14} 
                step={1} 
                className="py-4"
              />
            </div>
        </div>
      </Card>

      <div className="flex justify-between pt-8">
        <Button variant="ghost" onClick={prevStep} size="lg" className="px-8 rounded-2xl hover:bg-white/5">
          <ArrowLeft className="mr-2 w-5 h-5" /> Back
        </Button>
        <Button 
          onClick={nextStep} 
          size="lg" 
          className="px-12 rounded-2xl bg-primary shadow-lg shadow-primary/20"
        >
          Next Step <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}
