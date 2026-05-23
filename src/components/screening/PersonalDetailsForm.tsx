/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { useScreening } from '@/context/ScreeningContext';
import { PersonalDetails } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

export default function PersonalDetailsForm() {
  const { data, setPersonalDetails, nextStep } = useScreening();
  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<PersonalDetails>({
    defaultValues: data.personalDetails
  });

  const gender = watch('gender');

  const onSubmit = (formData: PersonalDetails) => {
    setPersonalDetails(formData);
    nextStep();
  };

  return (
    <Card className="glass p-8 border-white/5">
      <div className="mb-8">
        <h2 className="text-3xl font-heading font-bold mb-2">Personal Profile</h2>
        <p className="text-muted-foreground">Please provide your basic details for consistent physiological baseline analysis.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name</Label>
            <Input 
              id="fullName" 
              placeholder="John Doe" 
              className="glass" 
              {...register('fullName', { required: 'Name is required' })} 
            />
            {errors.fullName && <p className="text-xs text-red-400">{errors.fullName.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="age">Age</Label>
            <Input 
              id="age" 
              type="number" 
              placeholder="25" 
              className="glass" 
              {...register('age', { required: 'Age is required', min: 1, max: 120 })} 
            />
            {errors.age && <p className="text-xs text-red-400">{errors.age.message}</p>}
          </div>

          <div className="space-y-2">
            <Label>Gender</Label>
            <RadioGroup 
              defaultValue={gender} 
              onValueChange={(val) => setValue('gender', val as any)}
              className="flex gap-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="male" id="male" />
                <Label htmlFor="male">Male</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="female" id="female" />
                <Label htmlFor="female">Female</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="other" id="other" />
                <Label htmlFor="other">Other</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bloodGroup">Blood Group</Label>
            <Input 
              id="bloodGroup" 
              placeholder="O+" 
              className="glass" 
              {...register('bloodGroup')} 
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="height">Height (cm)</Label>
              <Input id="height" type="number" className="glass" {...register('height')} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input id="weight" type="number" className="glass" {...register('weight')} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="foodPreference">Food Preference</Label>
            <Select 
              value={watch('foodPreference')} 
              onValueChange={(val) => setValue('foodPreference', val as any)}
            >
              <SelectTrigger className="glass">
                <SelectValue placeholder="Select preference" />
              </SelectTrigger>
              <SelectContent className="glass">
                <SelectItem value="vegetarian">Vegetarian</SelectItem>
                <SelectItem value="non-vegetarian">Non-Vegetarian</SelectItem>
                <SelectItem value="vegan">Vegan</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8">
          <h3 className="text-lg font-bold mb-4">Lifestyle Indicators</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label>Smoking</Label>
              <Select value={watch('smoking')} onValueChange={(val) => setValue('smoking', val as any)}>
                <SelectTrigger className="glass">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glass">
                  <SelectItem value="never">Never</SelectItem>
                  <SelectItem value="occasionally">Occasionally</SelectItem>
                  <SelectItem value="regularly">Regularly</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Alcohol</Label>
              <Select value={watch('alcohol')} onValueChange={(val) => setValue('alcohol', val as any)}>
                <SelectTrigger className="glass">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glass">
                  <SelectItem value="never">Never</SelectItem>
                  <SelectItem value="occasionally">Occasionally</SelectItem>
                  <SelectItem value="regularly">Regularly</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Exercise</Label>
              <Select value={watch('exercise')} onValueChange={(val) => setValue('exercise', val as any)}>
                <SelectTrigger className="glass">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glass">
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="1-2 days">1-2 Days / week</SelectItem>
                  <SelectItem value="3-5 days">3-5 Days / week</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {gender === 'female' && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="border-t border-white/5 pt-8 space-y-4"
          >
            <Label htmlFor="menstrualCycle">Menstrual Cycle Phase (Optional)</Label>
            <Input id="menstrualCycle" placeholder="e.g. Regular, Follicular Phase" className="glass" {...register('menstrualCycle')} />
          </motion.div>
        )}

        <div className="flex justify-end pt-8">
          <Button type="submit" size="lg" className="px-8 rounded-2xl bg-primary shadow-lg shadow-primary/20">
            Next Step <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </form>
    </Card>
  );
}
