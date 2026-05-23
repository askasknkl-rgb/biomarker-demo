/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Microscope, Brain, Fingerprint, Activity, ShieldCheck, Search } from 'lucide-react';

const sequence = [
  { text: 'Initializing Neural Engine...', icon: Brain },
  { text: 'Analyzing facial biomarkers...', icon: Search },
  { text: 'Processing nail characteristics...', icon: Fingerprint },
  { text: 'Evaluating behavioral indicators...', icon: Activity },
  { text: 'Combining multimodal biomarkers...', icon: Microscope },
  { text: 'Generating health insights...', icon: ShieldCheck },
];

export default function LoadingAnalysis() {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => {
        if (prev >= sequence.length - 1) {
          clearInterval(timer);
          setTimeout(() => navigate('/results'), 1000);
          return prev;
        }
        return prev + 1;
      });
    }, 1200);

    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center p-6">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[128px] animate-pulse" />
      </div>

      <div className="relative w-64 h-64 mb-12">
        {/* Scanner Animation */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border-2 border-primary/20 border-dashed rounded-full"
        />
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute inset-4 border border-white/5 rounded-full"
        />
        
        <div className="absolute inset-0 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.5, opacity: 0 }}
              className="relative"
            >
              {React.createElement(sequence[index].icon, { size: 64, className: "text-primary" })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Scan line */}
        <motion.div 
          animate={{ top: ['0%', '100%', '0%'] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-0 right-0 h-0.5 bg-primary/40 shadow-[0_0_15px_rgba(var(--color-primary),0.8)] z-10"
        />
      </div>

      <div className="text-center space-y-4 max-w-sm">
        <h2 className="text-2xl font-heading font-bold tracking-tight">System Analyzing</h2>
        <div className="h-6">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-muted-foreground text-sm font-medium"
            >
              {sequence[index].text}
            </motion.p>
          </AnimatePresence>
        </div>
        
        <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mt-8">
           <motion.div 
            initial={{ width: '0%' }}
            animate={{ width: `${((index + 1) / sequence.length) * 100}%` }}
            className="h-full bg-primary shadow-[0_0_10px_rgba(var(--color-primary),0.5)]"
           />
        </div>
        <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/20 pt-4">
          Encrypted Biometric stream active
        </p>
      </div>
    </div>
  );
}
