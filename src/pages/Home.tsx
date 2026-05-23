/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Shield, Brain, Zap, ArrowRight, Dna, Fingerprint, Eye, Activity, Microscope } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Link } from 'react-router-dom';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[128px] animate-pulse" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-[128px] animate-pulse delay-1000" />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              AI-Powered Biomarker Analysis
            </div>
            <h1 className="font-heading text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
              Predict <span className="text-primary italic">Today</span>,<br />
              Prevent <span className="text-cyan-400">Tomorrow</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
              Next-generation health screening. We analyze facial, nail, and behavioral biomarkers to predict nutritional deficiencies and wellness risks before symptoms appear.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/screening">
                <Button size="lg" className="h-14 px-8 text-lg rounded-2xl bg-primary hover:scale-105 transition-all shadow-[0_0_30px_rgba(var(--color-primary),0.4)]">
                  Start Screening <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-2xl glass hover:bg-white/5 border-white/10">
                Explore Technology
              </Button>
            </div>

            <div className="pt-12 grid grid-cols-3 gap-8 border-t border-white/5">
              {[
                { label: 'Screening Accuracy', val: '94.8%' },
                { label: 'Health Indicators', val: '50+' },
                { label: 'Time to Analysis', val: '< 5s' },
              ].map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <div className="text-2xl font-bold font-heading">{stat.val}</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative glass aspect-square rounded-3xl overflow-hidden p-8 border-white/10 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="relative w-full h-full border border-white/5 rounded-full flex items-center justify-center"
              >
                 <div className="absolute inset-4 border border-primary/20 rounded-full border-dashed" />
                 <div className="absolute inset-12 border border-white/5 rounded-full" />
              </motion.div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Microscope className="w-32 h-32 text-primary opacity-80 animate-pulse" />
              </div>
              
              {/* Floating micro-cards */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-12 right-12 glass p-4 rounded-2xl border-white/10 shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                    <Activity className="w-4 h-4 text-green-500" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Vital Scan</div>
                    <div className="text-sm font-bold">Stable</div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
                className="absolute bottom-12 left-12 glass p-4 rounded-2xl border-white/10 shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <Brain className="w-4 h-4 text-blue-500" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-[10px] text-muted-foreground uppercase tracking-widest">AI Confidence</div>
                    <div className="text-sm font-bold">98.2%</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it Works */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="text-center space-y-4 mb-20">
          <h2 className="font-heading text-4xl font-bold">Simplified Health Analysis</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our multi-modal system combines visual biomarkers with behavioral data to create a comprehensive wellness profile.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-8"
        >
          {[
            { step: '01', title: 'Personal Details', desc: 'Securely input your profile and lifestyle data.', icon: Shield },
            { step: '02', title: 'Biomarker Upload', desc: 'Upload images of facial and nail biomarkers.', icon: Fingerprint },
            { step: '03', title: 'Behavioral Input', desc: 'Complete our AI-driven wellness questionnaire.', icon: Activity },
            { step: '04', title: 'AI Analysis', desc: 'Get your multimodal health prediction report.', icon: Zap },
          ].map((item) => (
            <motion.div key={item.step} variants={itemVariants} className="group">
              <Card className="glass relative h-full p-8 border-white/5 hover:border-primary/50 transition-all hover:-translate-y-2 group overflow-hidden">
                <div className="absolute -top-4 -right-4 text-8xl font-black text-white/5 group-hover:text-primary/10 transition-colors">{item.step}</div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <item.icon className="text-primary w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Biomarkers We analyze */}
      <section className="py-24 bg-white/5 relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="font-heading text-4xl font-bold leading-tight">
                Beyond Conventional <br />
                Screening Technology
              </h2>
              <p className="text-muted-foreground text-lg">
                We leverage state-of-the-art computer vision to identify micro-indicators that the human eye might miss.
              </p>

              <div className="space-y-6">
                {[
                  { icon: Dna, title: 'Facial Biomarkers', desc: 'Analyzing skin tone, texture, and eye area indicators.' },
                  { icon: Fingerprint, title: 'Nail Analysis', desc: 'Detecting lunula shape, ridging, and color variations. ' },
                  { icon: Eye, title: 'Ocular Indicators', desc: 'Corneal and conjunctival biomarkers for micronutrient tracking.' },
                ].map((feature) => (
                  <div key={feature.title} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                      <feature.icon className="text-primary w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold">{feature.title}</h4>
                      <p className="text-sm text-muted-foreground">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="glass rounded-3xl aspect-[4/5] overflow-hidden p-6 border-white/10 biotech-glow">
                   <div className="text-[10px] font-bold text-primary uppercase mb-2 tracking-widest">Scanning facial nodes</div>
                   <div className="w-full h-full rounded-2xl bg-black/40 border border-white/5 relative overflow-hidden">
                      <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 border border-primary/40 rounded-full animate-ping" />
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_black_100%)] opacity-60" />
                   </div>
                </div>
                <div className="glass rounded-3xl aspect-square overflow-hidden p-6 border-white/10">
                   <div className="text-[10px] font-bold text-cyan-400 uppercase mb-2 tracking-widest">Nail Matrix Analysis</div>
                   <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                      <motion.div animate={{ width: ['0%', '100%'] }} transition={{ duration: 3, repeat: Infinity }} className="h-full bg-cyan-400" />
                   </div>
                </div>
              </div>
              <div className="space-y-4 pt-12">
                <div className="glass rounded-3xl aspect-square overflow-hidden p-6 border-white/10">
                    <div className="text-[10px] font-bold text-purple-400 uppercase mb-2 tracking-widest">Behavioral Sync</div>
                    <div className="flex items-end gap-1 h-20">
                      {[1,2,3,4,5,6].map(i => (
                        <motion.div 
                          key={i}
                          animate={{ height: ['20%', '90%', '20%'] }} 
                          transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }} 
                          className="flex-1 bg-purple-400/30 rounded-t-sm" 
                        />
                      ))}
                    </div>
                </div>
                <div className="glass rounded-3xl aspect-[4/5] overflow-hidden p-6 border-white/10 biotech-glow">
                   <div className="text-[10px] font-bold text-primary uppercase mb-2 tracking-widest">Multi-modal Synthesis</div>
                   <div className="w-full h-full flex items-center justify-center">
                     <Brain className="w-16 h-16 text-primary animate-pulse" />
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
