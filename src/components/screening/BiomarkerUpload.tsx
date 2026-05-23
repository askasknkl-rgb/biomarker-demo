/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { useScreening } from '@/context/ScreeningContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Camera, Upload, X, Check, Image as ImageIcon, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface UploadCardProps {
  label: string;
  id: 'faceImage' | 'nailImage' | 'eyeImage';
  description: string;
  required?: boolean;
}

export default function BiomarkerUpload() {
  const { data, setBiomarkers, nextStep, prevStep } = useScreening();
  const [uploads, setUploads] = useState(data.biomarkers);
  const [uploading, setUploading] = useState<Record<string, number>>({});

  const handleFileChange = (id: keyof typeof uploads, file: File | null) => {
    if (file) {
      // Simulate upload progress
      setUploading(prev => ({ ...prev, [id]: 0 }));
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 30;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          setUploading(prev => ({ ...prev, [id]: 100 }));
          setTimeout(() => {
             setUploading(prev => {
                const n = { ...prev };
                delete n[id];
                return n;
             });
          }, 500);
        }
        setUploading(prev => ({ ...prev, [id]: progress }));
      }, 200);

      const newUploads = { ...uploads, [id]: file };
      setUploads(newUploads);
      setBiomarkers(newUploads);
    } else {
      const newUploads = { ...uploads, [id]: null };
      setUploads(newUploads);
      setBiomarkers(newUploads);
    }
  };

  const UploadCard = ({ label, id, description, required }: UploadCardProps) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const file = uploads[id];
    const isUploading = uploading[id] !== undefined;
    const progress = uploading[id] || 0;

    return (
      <Card className={`glass p-6 border-white/5 relative overflow-hidden transition-all ${file ? 'border-primary/50' : 'hover:border-white/20'}`}>
        <div className="flex flex-col items-center text-center gap-4">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-colors ${file ? 'bg-primary/20 text-primary' : 'bg-white/5 text-muted-foreground'}`}>
            {file ? <Check className="w-8 h-8" /> : <Camera className="w-8 h-8" />}
          </div>
          
          <div className="space-y-1">
            <h3 className="font-bold">{label} {required && <span className="text-red-400">*</span>}</h3>
            <p className="text-xs text-muted-foreground leading-tight">{description}</p>
          </div>

          <AnimatePresence mode="wait">
            {file ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="w-full space-y-4"
              >
                <div className="relative group aspect-video rounded-xl overflow-hidden bg-black/40 border border-white/10">
                   <img 
                    src={URL.createObjectURL(file)} 
                    alt={label} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                   />
                   <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Button size="icon" variant="destructive" className="rounded-full" onClick={() => handleFileChange(id, null)}>
                        <X className="w-4 h-4" />
                      </Button>
                   </div>
                </div>
                <div className="text-[10px] uppercase font-bold text-primary tracking-widest flex items-center justify-center gap-2">
                  <Check className="w-3 h-3" /> Ready for AI Analysis
                </div>
              </motion.div>
            ) : isUploading ? (
              <div className="w-full space-y-2">
                <Progress value={progress} className="h-1.5" />
                <span className="text-[10px] text-muted-foreground animate-pulse uppercase tracking-widest">Processing Image...</span>
              </div>
            ) : (
              <div className="w-full flex gap-2">
                <Button variant="outline" className="flex-1 glass border-white/10" onClick={() => inputRef.current?.click()}>
                  <Upload className="w-4 h-4 mr-2" /> Upload
                </Button>
                {/* <Button variant="outline" className="flex-1 glass border-white/10">
                  <Camera className="w-4 h-4 mr-2" /> Camera
                </Button> */}
              </div>
            )}
          </AnimatePresence>

          <input 
            type="file" 
            ref={inputRef} 
            className="hidden" 
            accept="image/*" 
            onChange={(e) => handleFileChange(id, e.target.files?.[0] || null)}
          />
        </div>
      </Card>
    );
  };

  const isComplete = uploads.faceImage && uploads.nailImage;

  return (
    <div className="space-y-8">
      <div className="mb-8">
        <h2 className="text-3xl font-heading font-bold mb-2">Biomarker Data</h2>
        <p className="text-muted-foreground">High-resolution images help our AI models detect subtle physiological indicators.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <UploadCard 
          id="faceImage" 
          label="Face Image" 
          description="Front view, good lighting. Avoid glasses or makeup."
          required
        />
        <UploadCard 
          id="nailImage" 
          label="Nail Image" 
          description="Clear view of fingernails. Avoid nail polish."
          required
        />
        <UploadCard 
          id="eyeImage" 
          label="Eye Image" 
          description="Optional. High resolution view of the iris & sclera."
        />
      </div>

      <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 flex items-start gap-4">
        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
          <ImageIcon className="text-primary w-5 h-5" />
        </div>
        <div className="text-sm">
          <span className="font-bold text-primary block mb-1">Privacy & Security</span>
          <p className="text-muted-foreground leading-relaxed">
            Your images are processed securely using on-chip encryption. We do not store biometric data after the analysis is complete.
          </p>
        </div>
      </div>

      <div className="flex justify-between pt-8">
        <Button variant="ghost" onClick={prevStep} size="lg" className="px-8 rounded-2xl hover:bg-white/5">
          <ArrowLeft className="mr-2 w-5 h-5" /> Back
        </Button>
        <Button 
          onClick={nextStep} 
          disabled={!isComplete}
          size="lg" 
          className={`px-12 rounded-2xl transition-all shadow-lg ${isComplete ? 'bg-primary shadow-primary/20' : 'bg-muted'}`}
        >
          Next Step <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}
