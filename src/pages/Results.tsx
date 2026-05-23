/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip 
} from 'recharts';
import { 
  ShieldCheck, AlertTriangle, Download, RefreshCw, 
  Droplets, Zap, Moon, Brain, Apple, TrendingUp 
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';

const radarData = [
  { subject: 'Iron', A: 45, fullMark: 100 },
  { subject: 'Hydration', A: 60, fullMark: 100 },
  { subject: 'Sleep', A: 55, fullMark: 100 },
  { subject: 'Stress', A: 75, fullMark: 100 },
  { subject: 'Nutrition', A: 65, fullMark: 100 },
  { subject: 'Exercise', A: 40, fullMark: 100 },
];

const trendData = [
  { name: 'Week 1', score: 65 },
  { name: 'Week 2', score: 58 },
  { name: 'Week 3', score: 62 },
  { name: 'Week 4', score: 60 },
];

export default function Results() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-heading font-bold mb-2">Health Dashboard</h1>
          <p className="text-muted-foreground">Comprehensive multimodal analysis report generated on May 17, 2026.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="glass border-white/10 rounded-2xl">
            <RefreshCw className="mr-2 w-4 h-4" /> Re-scan
          </Button>
          <Button className="bg-primary rounded-2xl shadow-lg shadow-primary/20">
            <Download className="mr-2 w-4 h-4" /> Download Report
          </Button>
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Overall Wellness', val: '62%', status: 'Average', icon: ShieldCheck, color: 'text-primary' },
          { label: 'AI Confidence', val: '89.4%', status: 'High', icon: Brain, color: 'text-purple-400' },
          { label: 'Biomarkers Read', val: '24', status: 'Optimal', icon: Zap, color: 'text-yellow-400' },
          { label: 'Primary Risk', val: 'Iron', status: 'Moderate', icon: AlertTriangle, color: 'text-orange-400' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="glass p-6 border-white/5 space-y-2 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <stat.icon size={48} />
              </div>
              <div className="text-xs text-muted-foreground uppercase tracking-widest font-bold">{stat.label}</div>
              <div className="text-3xl font-bold flex items-baseline gap-2">
                {stat.val}
                <Badge variant="outline" className={`${stat.color} border-current/20 text-[10px]`}>{stat.status}</Badge>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Risk Indicators */}
        <Card className="glass p-8 border-white/5 lg:col-span-1 space-y-8">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" /> Risk Indicators
          </h3>

          <div className="space-y-8">
            {[
              { label: 'Iron Deficiency Risk', value: 72, risk: 'Moderate', color: 'bg-orange-500' },
              { label: 'Hydration Status', value: 45, risk: 'Low', color: 'bg-red-500' },
              { label: 'Sleep Health', value: 55, risk: 'Average', color: 'bg-yellow-500' },
              { label: 'Stress Biomarkers', value: 82, risk: 'Elevated', color: 'bg-red-600' },
              { label: 'Nutrition Score', value: 64, risk: 'Good', color: 'bg-green-500' },
            ].map((item) => (
              <div key={item.label} className="space-y-3">
                <div className="flex justify-between items-center text-sm font-medium">
                  <span>{item.label}</span>
                  <span className="text-muted-foreground">{item.risk}</span>
                </div>
                <div className="relative h-2 w-full bg-white/5 rounded-full overflow-hidden">
                   <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className={`h-full ${item.color} shadow-[0_0_10px_rgba(0,0,0,0.5)]`} 
                   />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Radar Wellness Chart */}
        <Card className="glass p-8 border-white/5 lg:col-span-2 flex flex-col items-center justify-center min-h-[400px]">
           <h3 className="text-xl font-bold mb-8 w-full text-left">Wellness Profile Matrix</h3>
           <div className="w-full h-full min-h-[350px]">
             <ResponsiveContainer width="100%" height="100%">
               <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                 <PolarGrid stroke="#ffffff20" />
                 <PolarAngleAxis dataKey="subject" tick={{ fill: '#888', fontSize: 12 }} />
                 <Radar
                   name="You"
                   dataKey="A"
                   stroke="var(--color-primary)"
                   fill="var(--color-primary)"
                   fillOpacity={0.3}
                 />
                 <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                 />
               </RadarChart>
             </ResponsiveContainer>
           </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recommendations */}
        <Card className="glass p-8 border-white/5">
          <h3 className="text-xl font-bold mb-6">AI Recommendations</h3>
          <div className="space-y-6">
            {[
              { icon: Apple, title: 'Nutritional Intervention', desc: 'Increase iron-rich foods like spinach, lentils, and lean proteins to address moderate deficiency markers.', color: 'text-orange-400' },
              { icon: Droplets, title: 'Hydration Protocol', desc: 'Target 3.2L of water daily. Your biomarkers indicate cellular dehydration.', color: 'text-blue-400' },
              { icon: Moon, title: 'Circadian Alignment', desc: 'Maintain consistent sleep/wake times. Elevated stress biomarkers detected at rest.', color: 'text-purple-400' },
            ].map((rec) => (
              <div key={rec.title} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/[0.07] transition-colors">
                <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0 ${rec.color}`}>
                  <rec.icon className="w-6 h-6" />
                </div>
                <div>
                   <h4 className="font-bold text-sm mb-1">{rec.title}</h4>
                   <p className="text-xs text-muted-foreground leading-relaxed">{rec.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Historical Trend */}
        <Card className="glass p-8 border-white/5 space-y-6">
           <h3 className="text-xl font-bold">Health Score History</h3>
           <div className="h-[250px] w-full">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={trendData}>
                 <defs>
                   <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                     <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff10" />
                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 12 }} />
                 <YAxis hide />
                 <Tooltip 
                   cursor={{ stroke: 'rgba(255,255,255,0.1)' }}
                   contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                   itemStyle={{ color: '#fff' }}
                 />
                 <Area type="monotone" dataKey="score" stroke="var(--color-primary)" fillOpacity={1} fill="url(#colorScore)" />
               </AreaChart>
             </ResponsiveContainer>
           </div>
           <div className="flex items-center gap-2 text-xs text-muted-foreground p-4 rounded-xl bg-primary/5 border border-primary/20">
             <p>Your overall health score has decreased by <span className="text-orange-400 font-bold">3.2%</span> compared to last month. Following recommendations could improve your score significantly.</p>
           </div>
        </Card>
      </div>
      
      {/* Disclaimer */}
      <div className="text-center max-w-3xl mx-auto opacity-50 px-4">
        <p className="text-[10px] uppercase tracking-widest font-bold mb-2">Medical Disclaimer</p>
        <p className="text-[10px] leading-relaxed">
          This multimodal analysis identifies probable risks based on visual and behavioral biomarkers. It is NOT a clinical diagnosis. Please consult a qualified medical professional for blood laboratory verification and treatment. Fingerprint and facial biomarker scanning is processed according to ISO/IEC 19794-2 biometric standards.
        </p>
      </div>
    </div>
  );
}
