
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, Cpu, TrendingUp, HeartPulse, Smartphone, Share2, Database, Brain, Zap, Sun, Droplets, Shield, ArrowDown, PieChart, BarChart3, LineChart, Bell, Calendar, Moon, User, Menu, CheckCircle2, AlertCircle, Clock } from 'lucide-react';

// --- HELIOS DASHBOARD MOCKUP ---
export const HeliosDashboardMockup: React.FC = () => {
  return (
    <div className="w-full max-w-6xl mx-auto bg-slate-950 rounded-3xl shadow-2xl border border-slate-800 overflow-hidden font-sans text-slate-200 flex flex-col md:flex-row h-auto min-h-[800px]">
      {/* Sidebar */}
      <div className="w-full md:w-64 bg-slate-900/50 border-r border-slate-800 p-6 flex flex-col justify-between shrink-0">
         <div>
             <div className="flex items-center gap-3 mb-10 text-white">
                 <div className="w-8 h-8 bg-[#D4A373] rounded-lg flex items-center justify-center font-serif font-bold text-slate-900">H</div>
                 <span className="font-bold tracking-wider">HELIOS AI</span>
             </div>
             
             <nav className="space-y-2">
                 {[
                     { icon: Activity, label: 'Dashboard', active: true },
                     { icon: Calendar, label: 'Schedule', active: false },
                     { icon: HeartPulse, label: 'Health Report', active: false },
                     { icon: Brain, label: 'AI Analysis', active: false },
                     { icon: User, label: 'Profile', active: false },
                 ].map((item, i) => (
                     <div key={i} className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${item.active ? 'bg-blue-600/20 text-blue-400 border border-blue-600/30' : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'}`}>
                         <item.icon size={18} />
                         <span className="text-sm font-medium">{item.label}</span>
                     </div>
                 ))}
             </nav>
         </div>

         <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
             <div className="flex items-center gap-3 mb-3">
                 <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                     <Zap size={14} className="text-emerald-400" />
                 </div>
                 <div className="text-xs">
                     <div className="text-slate-400">Battery Status</div>
                     <div className="font-bold text-white">Smart Ring 82%</div>
                 </div>
             </div>
         </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-[#0B1120]">
          {/* Header */}
          <header className="h-20 border-b border-slate-800 flex items-center justify-between px-8 bg-slate-900/30 backdrop-blur">
              <div>
                  <h2 className="text-xl font-bold text-white">Good Morning, Michael</h2>
                  <p className="text-xs text-slate-500">Today is October 24, 2025</p>
              </div>
              <div className="flex items-center gap-6">
                  <div className="relative cursor-pointer">
                      <Bell size={20} className="text-slate-400 hover:text-white transition-colors" />
                      <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
                  </div>
                  <div className="flex items-center gap-3 pl-6 border-l border-slate-800">
                      <div className="text-right hidden sm:block">
                          <div className="text-sm font-bold text-white">Michael P.</div>
                          <div className="text-[10px] text-emerald-400">Premium Member</div>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-slate-700 to-slate-600 border-2 border-slate-700 overflow-hidden">
                          <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&h=100&q=80" alt="Profile" className="w-full h-full object-cover opacity-80" />
                      </div>
                  </div>
              </div>
          </header>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-8">
              {/* Top Stats Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  {/* Recovery Score */}
                  <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 relative overflow-hidden group hover:border-slate-700 transition-all">
                      <div className="flex justify-between items-start mb-4">
                          <div className="p-2 bg-emerald-500/10 rounded-lg"><Activity size={18} className="text-emerald-400"/></div>
                          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded">+4%</span>
                      </div>
                      <div className="text-3xl font-bold text-white mb-1">82<span className="text-sm font-normal text-slate-500 ml-1">/100</span></div>
                      <div className="text-xs text-slate-400">Recovery Score</div>
                      {/* Ring Chart Background */}
                      <svg className="absolute right-[-20px] bottom-[-20px] w-24 h-24 opacity-20" viewBox="0 0 36 36">
                          <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#10B981" strokeWidth="4" strokeDasharray="82, 100" />
                      </svg>
                  </div>

                  {/* HRV */}
                  <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 relative overflow-hidden group hover:border-slate-700 transition-all">
                      <div className="flex justify-between items-start mb-4">
                          <div className="p-2 bg-blue-500/10 rounded-lg"><HeartPulse size={18} className="text-blue-400"/></div>
                          <span className="text-xs font-bold text-slate-400 bg-slate-800 px-2 py-1 rounded">Normal</span>
                      </div>
                      <div className="text-3xl font-bold text-white mb-1">42<span className="text-sm font-normal text-slate-500 ml-1">ms</span></div>
                      <div className="text-xs text-slate-400">Heart Rate Variability</div>
                      <div className="absolute bottom-0 left-0 w-full h-1 bg-slate-800">
                           <div className="h-full bg-blue-500 w-[42%]"></div>
                      </div>
                  </div>

                  {/* Stress Level */}
                  <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 relative overflow-hidden group hover:border-slate-700 transition-all">
                      <div className="flex justify-between items-start mb-4">
                          <div className="p-2 bg-orange-500/10 rounded-lg"><Brain size={18} className="text-orange-400"/></div>
                          <span className="text-xs font-bold text-orange-400 bg-orange-500/10 px-2 py-1 rounded">Moderate</span>
                      </div>
                      <div className="text-3xl font-bold text-white mb-1">35<span className="text-sm font-normal text-slate-500 ml-1">/100</span></div>
                      <div className="text-xs text-slate-400">Stress Level</div>
                  </div>

                  {/* Sleep Quality */}
                  <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 relative overflow-hidden group hover:border-slate-700 transition-all">
                      <div className="flex justify-between items-start mb-4">
                          <div className="p-2 bg-purple-500/10 rounded-lg"><Moon size={18} className="text-purple-400"/></div>
                          <div className="flex text-yellow-500 text-[10px] gap-0.5">
                             {[1,2,3,4].map(i => <Sun key={i} size={10} fill="currentColor" />)}
                             <Sun size={10} className="opacity-30" fill="currentColor" />
                          </div>
                      </div>
                      <div className="text-3xl font-bold text-white mb-1">7<span className="text-xl">h</span> 12<span className="text-xl">m</span></div>
                      <div className="text-xs text-slate-400">Sleep Duration</div>
                  </div>
              </div>

              {/* Main Dashboard Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[500px]">
                  {/* Real-time ECG (2/3 width) */}
                  <div className="lg:col-span-2 bg-slate-900 rounded-3xl border border-slate-800 p-6 flex flex-col relative overflow-hidden">
                      <div className="flex justify-between items-center mb-6 z-10">
                          <h3 className="text-lg font-bold text-white flex items-center gap-2">
                             <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                             Real-time ECG
                          </h3>
                          <div className="flex gap-2">
                             <button className="px-3 py-1 rounded-md bg-slate-800 text-xs font-bold text-white border border-slate-700">Live</button>
                             <button className="px-3 py-1 rounded-md hover:bg-slate-800 text-xs text-slate-400 transition-colors">1H</button>
                             <button className="px-3 py-1 rounded-md hover:bg-slate-800 text-xs text-slate-400 transition-colors">24H</button>
                          </div>
                      </div>
                      
                      <div className="flex-1 relative bg-[#050914] rounded-xl border border-slate-800 overflow-hidden flex items-center">
                           {/* Grid Lines */}
                           <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
                           
                           {/* ECG Animation */}
                           <svg className="w-full h-32 absolute left-0 top-1/2 -translate-y-1/2 overflow-visible">
                                <defs>
                                  <linearGradient id="ecgGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="rgba(6,182,212,0)" />
                                    <stop offset="80%" stopColor="rgba(6,182,212,1)" />
                                    <stop offset="100%" stopColor="rgba(6,182,212,0)" />
                                  </linearGradient>
                                </defs>
                                <motion.path 
                                   d="M0 64 L50 64 L60 40 L70 90 L80 64 L120 64 L130 30 L140 100 L150 64 L190 64 L200 40 L210 90 L220 64 L260 64"
                                   fill="none" 
                                   stroke="url(#ecgGradient)" 
                                   strokeWidth="2"
                                   strokeLinecap="round"
                                   strokeLinejoin="round"
                                   initial={{ x: -260 }}
                                   animate={{ x: 0 }}
                                   transition={{ 
                                     repeat: Infinity, 
                                     duration: 2, 
                                     ease: "linear" 
                                   }}
                                   // To make it seamless, we would need a proper repeating pattern, this is a simulation
                                   style={{ translateX: '100%' }} // This is pseudo-code for the effect, actual continuous SVG scrolling is complex
                                />
                                {/* Simulated Path for visual simplicity */}
                                <path d="M-100 64 L800 64" stroke="rgba(6,182,212,0.1)" strokeWidth="1" />
                                <motion.polyline 
                                   points="0,64 20,64 30,44 40,84 50,64 100,64 110,34 120,94 130,64 180,64 190,44 200,84 210,64 260,64 270,34 280,94 290,64 340,64"
                                   fill="none"
                                   stroke="#22d3ee"
                                   strokeWidth="2"
                                   className="drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]"
                                   initial={{ x: 0 }}
                                   animate={{ x: -160 }}
                                   transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                                />
                                 <motion.polyline 
                                   points="320,64 340,64 350,44 360,84 370,64 420,64 430,34 440,94 450,64 500,64 510,44 520,84 530,64 580,64 590,34 600,94 610,64 660,64"
                                   fill="none"
                                   stroke="#22d3ee"
                                   strokeWidth="2"
                                   className="drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]"
                                   initial={{ x: 0 }}
                                   animate={{ x: -160 }}
                                   transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                                />
                           </svg>
                      </div>
                      
                      <div className="mt-6 grid grid-cols-3 gap-4">
                          <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800">
                              <div className="text-xs text-slate-500 mb-1">Current BPM</div>
                              <div className="text-2xl font-bold text-white">72 <span className="text-sm font-normal text-slate-500">bpm</span></div>
                          </div>
                          <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800">
                              <div className="text-xs text-slate-500 mb-1">Oxygen (SpO2)</div>
                              <div className="text-2xl font-bold text-white">98 <span className="text-sm font-normal text-slate-500">%</span></div>
                          </div>
                          <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800">
                              <div className="text-xs text-slate-500 mb-1">Skin Temp</div>
                              <div className="text-2xl font-bold text-white">36.5 <span className="text-sm font-normal text-slate-500">°C</span></div>
                          </div>
                      </div>
                  </div>

                  {/* Right Column: AI & Next Action */}
                  <div className="flex flex-col gap-6">
                       {/* AI Recommendation */}
                       <div className="bg-gradient-to-br from-indigo-900/80 to-slate-900 p-6 rounded-3xl border border-indigo-500/30 relative overflow-hidden flex-1">
                           <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 blur-[50px] rounded-full pointer-events-none"></div>
                           <div className="flex items-center gap-3 mb-4">
                               <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center shadow-lg">
                                   <Brain size={20} className="text-white" />
                               </div>
                               <div>
                                   <h4 className="font-bold text-white text-sm">AI Dr. Helios</h4>
                                   <div className="text-[10px] text-indigo-200 flex items-center gap-1">
                                       <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div> Online
                                   </div>
                               </div>
                           </div>
                           <div className="bg-white/5 p-4 rounded-xl border border-white/10 mb-4">
                               <p className="text-sm text-slate-200 leading-relaxed font-light">
                                   "Michael, I noticed your HRV dropped by 15% after yesterday's workout. I recommend a <strong>20-min Near-Infrared session</strong> focusing on your lower back today to accelerate recovery."
                               </p>
                           </div>
                           <div className="flex gap-2">
                               <button className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-colors">Accept</button>
                               <button className="flex-1 py-2 bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold rounded-lg transition-colors">Details</button>
                           </div>
                       </div>

                       {/* Next Treatment */}
                       <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800">
                           <div className="flex justify-between items-center mb-4">
                               <h4 className="font-bold text-white text-sm">Next Session</h4>
                               <span className="text-[10px] bg-slate-800 px-2 py-1 rounded text-slate-400">Today</span>
                           </div>
                           
                           <div className="flex items-center gap-4 mb-6">
                               <div className="w-12 h-12 bg-[#D4A373]/20 rounded-xl flex flex-col items-center justify-center border border-[#D4A373]/30 text-[#D4A373]">
                                   <span className="text-xs font-bold">PM</span>
                                   <span className="text-lg font-bold leading-none">03</span>
                               </div>
                               <div>
                                   <div className="font-bold text-white">Spine Therapy</div>
                                   <div className="text-xs text-slate-500">Helios Lounge Gangnam</div>
                               </div>
                           </div>
                           
                           <button className="w-full py-3 rounded-xl bg-white text-slate-900 font-bold text-sm hover:bg-slate-200 transition-colors flex items-center justify-center gap-2">
                               <Clock size={16} />
                               Check In Now
                           </button>
                       </div>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
};

// --- INTERACTIVE PENETRATION DEMO ---
const InteractivePenetrationDemo: React.FC = () => {
  const [mode, setMode] = useState<'UV' | 'Red' | 'NIR'>('NIR');
  const [power, setPower] = useState(300); // 100 to 300 watts

  // Calculate depth percentage based on mode and power
  const getDepth = () => {
    if (mode === 'UV') return 15; // Epidermis
    if (mode === 'Red') return 35; // Dermis
    // NIR depth depends on power.
    // 100W -> ~55% (Subcutaneous)
    // 300W -> ~95% (Muscle/Bone)
    const base = 55;
    const extra = ((power - 100) / 200) * 40;
    return base + extra;
  };

  const getColor = () => {
    if (mode === 'UV') return 'from-purple-400 to-purple-600';
    if (mode === 'Red') return 'from-red-400 to-red-600';
    return 'from-amber-400 to-red-700';
  };

  const getLabel = () => {
     if (mode === 'UV') return { wav: '200-400nm', depth: '0.1mm (표피)', effect: '살균, 비타민D 생성 (과다시 화상 위험)' };
     if (mode === 'Red') return { wav: '630-660nm', depth: '2-3mm (진피)', effect: '피부 탄력, 콜라겐 생성 촉진' };
     return { wav: '700-1400nm', depth: `~${(power * 0.06).toFixed(1)}cm (심부)`, effect: 'ATP 생성 폭발, 통증 완화, 심부 조직 재생' };
  };

  const info = getLabel();

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-stone-200">
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Visualization Area */}
        <div className="relative flex-1 h-[400px] bg-stone-50 rounded-xl overflow-hidden border border-stone-200 shadow-inner">
           {/* Layers Background */}
           <div className="absolute inset-0 flex flex-col opacity-90 pointer-events-none">
              <div className="h-[15%] bg-[#f5e8e8] border-b border-stone-300 flex items-center justify-end px-4">
                  <span className="text-[10px] text-stone-500 font-mono tracking-wider uppercase">Epidermis (표피)</span>
              </div>
              <div className="h-[25%] bg-[#eddede] border-b border-stone-300 flex items-center justify-end px-4">
                  <span className="text-[10px] text-stone-500 font-mono tracking-wider uppercase">Dermis (진피)</span>
              </div>
              <div className="h-[25%] bg-[#e6d4d4] border-b border-stone-300 flex items-center justify-end px-4">
                  <span className="text-[10px] text-stone-500 font-mono tracking-wider uppercase">Subcutaneous (피하지방)</span>
              </div>
              <div className="h-[35%] bg-[#dccbcb] flex items-start pt-4 justify-end px-4">
                  <span className="text-[10px] text-stone-600 font-mono tracking-wider uppercase font-bold">Muscle / Bone (근육/뼈)</span>
              </div>
           </div>
           
           {/* Light Beam Animation */}
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-full pointer-events-none z-10">
              {/* Emitter Head */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-24 h-8 bg-stone-800 rounded-b-xl shadow-lg z-20 flex items-end justify-center pb-1">
                  <div className="w-16 h-1 bg-stone-600 rounded-full"></div>
              </div>
              
              {/* Main Beam */}
              <motion.div 
                 className={`w-full bg-gradient-to-b ${getColor()} opacity-40 blur-xl absolute top-0 left-0 rounded-b-full`}
                 animate={{ height: `${getDepth()}%` }}
                 transition={{ type: 'spring', stiffness: 40, damping: 20 }}
              />
              {/* Core Beam (Intense Center) */}
               <motion.div 
                 className={`w-1/2 bg-gradient-to-b from-white via-white/50 to-transparent opacity-90 blur-md absolute top-0 left-1/4 rounded-b-full`}
                 animate={{ height: `${getDepth()}%` }}
                 transition={{ type: 'spring', stiffness: 40, damping: 20 }}
              />
              
              {/* Particles */}
              {mode === 'NIR' && (
                  <div className="absolute inset-0 overflow-hidden">
                      {[...Array(5)].map((_, i) => (
                          <motion.div
                              key={i}
                              className="absolute w-1 h-1 bg-white rounded-full opacity-70"
                              initial={{ top: '0%', left: `${20 + Math.random() * 60}%`, opacity: 0 }}
                              animate={{ top: `${getDepth()}%`, opacity: [0, 1, 0] }}
                              transition={{ 
                                  repeat: Infinity, 
                                  duration: 1 + Math.random(), 
                                  delay: Math.random() * 0.5,
                                  ease: "linear"
                              }}
                          />
                      ))}
                  </div>
              )}
           </div>
           
           {/* Depth Marker Line */}
           <motion.div 
              className="absolute w-full border-t border-dashed border-slate-500/50 flex items-center z-0"
              animate={{ top: `${getDepth()}%` }}
              transition={{ type: 'spring', stiffness: 40, damping: 20 }}
           >
               <div className="absolute right-2 -top-3 bg-white/80 px-2 py-0.5 rounded text-[10px] font-bold shadow-sm backdrop-blur-sm">
                   Target Depth
               </div>
           </motion.div>
        </div>

        {/* Controls Area */}
        <div className="w-full lg:w-80 flex flex-col gap-8">
            {/* Wavelength Select */}
            <div>
                <label className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-3 block flex items-center gap-2">
                    <Sun size={14} /> Light Spectrum
                </label>
                <div className="flex gap-2 p-1 bg-stone-100 rounded-xl border border-stone-200">
                    {['UV', 'Red', 'NIR'].map(t => (
                        <button 
                          key={t}
                          onClick={() => setMode(t as any)}
                          className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all duration-300 ${
                              mode === t 
                              ? 'bg-stone-800 text-white shadow-lg transform scale-105' 
                              : 'text-stone-500 hover:bg-stone-200 hover:text-stone-700'
                          }`}
                        >
                            {t}
                        </button>
                    ))}
                </div>
            </div>

            {/* Power Slider (Conditional) */}
            <div className={`transition-all duration-500 ${mode === 'NIR' ? 'opacity-100 translate-y-0' : 'opacity-40 translate-y-2 pointer-events-none grayscale'}`}>
                 <div className="flex justify-between mb-3 items-end">
                    <label className="text-xs font-bold text-stone-400 uppercase tracking-widest flex items-center gap-2">
                        <Zap size={14} /> Power Output
                    </label>
                    <span className="text-lg font-serif font-bold text-amber-600">{power}W</span>
                 </div>
                 <div className="relative h-6 flex items-center">
                    <input 
                      type="range" 
                      min="100" 
                      max="300" 
                      step="10"
                      value={power} 
                      onChange={(e) => setMode('NIR') || setPower(Number(e.target.value))}
                      className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-amber-600 z-10 relative"
                    />
                     <div className="absolute left-0 w-full flex justify-between px-1">
                        {[100, 150, 200, 250, 300].map(v => (
                            <div key={v} className="w-px h-2 bg-stone-300 mt-4"></div>
                        ))}
                     </div>
                 </div>
                 <div className="flex justify-between text-[10px] text-stone-400 mt-2 font-medium">
                     <span>Standard (100W)</span>
                     <span className="text-amber-600 font-bold">Helios (300W)</span>
                 </div>
            </div>

            {/* Info Box */}
            <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm flex-1 flex flex-col justify-center relative overflow-hidden">
                <div className={`absolute inset-0 opacity-5 bg-gradient-to-br ${getColor()}`}></div>
                <div className="relative z-10 space-y-4">
                    <div className="flex justify-between items-start border-b border-stone-100 pb-3">
                        <div>
                            <span className="text-[10px] text-stone-400 uppercase block tracking-wider mb-1">Target Wavelength</span>
                            <span className="font-mono text-base font-bold text-stone-800">{info.wav}</span>
                        </div>
                        <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${getColor()}`}></div>
                    </div>
                    
                    <div>
                        <span className="text-[10px] text-stone-400 uppercase block tracking-wider mb-1">Effective Depth</span>
                        <span className="font-serif text-2xl font-bold text-stone-800">{info.depth}</span>
                    </div>
                    
                    <div className="pt-1">
                        <span className="text-[10px] text-stone-400 uppercase block tracking-wider mb-2">Therapeutic Effect</span>
                        <div className="bg-stone-50 p-3 rounded-lg border border-stone-100 text-sm text-stone-600 leading-relaxed font-medium">
                            {info.effect}
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

// --- NEAR-INFRARED SCIENCE INFOGRAPHIC ---
export const NearInfraredScienceInfographic: React.FC = () => {
  return (
    <div className="w-full max-w-5xl mx-auto bg-white shadow-2xl border border-stone-200 rounded-3xl overflow-hidden font-sans text-stone-800">
      {/* Header */}
      <div className="bg-[#2D2424] text-[#FFFBF9] p-10 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,#E6B8A2_0%,transparent_70%)]"></div>
        <h3 className="font-serif text-4xl font-bold mb-2 relative z-10">The Science of Light Therapy</h3>
        <p className="text-[#D4A373] uppercase tracking-[0.3em] text-xs font-bold relative z-10">근적외선 치료의 과학적 원리</p>
      </div>

      {/* Educational Narrative Section */}
      <div className="p-10 md:p-14 bg-white border-b border-stone-100">
        <div className="max-w-3xl mx-auto space-y-8">
          
          {/* Hook */}
          <div className="text-center">
            <h4 className="text-2xl md:text-3xl font-serif font-bold text-nobel-dark mb-4 leading-snug">
              "빛으로 치유한다는 것이 가능할까요?"
            </h4>
            <p className="text-lg text-stone-600 leading-relaxed font-light break-keep">
              식물이 햇빛을 받아 에너지를 만드는 광합성처럼, 우리 몸의 세포도 특정한 파장의 빛에 반응하여 생체 에너지를 생성합니다. 단순한 온열 효과를 넘어선, <strong>광생체조절(PBM)</strong>의 과학을 소개합니다.
            </p>
          </div>

          <div className="h-px w-20 bg-[#E6B8A2] mx-auto"></div>

          {/* Scientific Explanation & Metaphor */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <div>
               <h5 className="text-lg font-bold text-nobel-dark mb-3 flex items-center gap-2">
                 <Sun size={18} className="text-amber-500"/> 세포를 위한 무선 충전기
               </h5>
               <p className="text-stone-600 text-sm leading-relaxed text-justify break-keep">
                 근적외선(NIR)은 태양광 중 가장 깊이 침투하는 '생명의 빛'입니다. 자외선처럼 피부를 태우지 않고, 가시광선보다 깊숙이 도달합니다. 
                 마치 <span className="font-bold text-amber-600 bg-amber-50 px-1 rounded">스마트폰 무선 충전기</span>가 배터리를 채우듯, 근적외선은 세포 속 미토콘드리아를 자극하여 
                 생체 에너지원인 <strong>ATP 생성을 30~40% 이상 증폭</strong>시킵니다. 이렇게 충전된 에너지는 손상된 조직을 스스로 복구하는 연료가 됩니다.
               </p>
            </div>
            <div>
               <h5 className="text-lg font-bold text-nobel-dark mb-3 flex items-center gap-2">
                 <Shield size={18} className="text-blue-500"/> NASA가 입증한 안전성
               </h5>
               <p className="text-stone-600 text-sm leading-relaxed text-justify break-keep">
                 이미 NASA(미 항공우주국)는 우주비행사의 근육 위축 방지와 상처 치유를 위해 이 기술을 사용해왔습니다. 
                 현재는 FDA 승인을 통해 통증 완화, 혈류 개선, 염증 감소 효과가 입증된 안전한 의료 기술로 자리 잡았습니다. 
                 부작용이 거의 없는 비침습적 치료법으로, 약물 의존도를 낮출 수 있는 가장 강력한 대안입니다.
               </p>
            </div>
          </div>

          {/* Helios Differentiation */}
          <div className="bg-[#F9F5F2] p-6 rounded-2xl border border-stone-100 mt-4 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-amber-100 rounded-bl-full opacity-50 pointer-events-none"></div>
             <h5 className="text-lg font-bold text-nobel-dark mb-3 relative z-10">헬리오스만의 압도적 기술 격차</h5>
             <p className="text-stone-600 text-sm leading-relaxed mb-4 relative z-10 break-keep">
               시중의 일반적인 LED 마스크나 저가형 조사기는 1~5W 수준의 낮은 출력으로 피부 표피층(약 2-3mm)에만 머무릅니다. 
               반면, 헬리오스는 독보적인 <strong>300W 고출력 기술</strong>을 통해 빛을 <strong>최대 18cm 깊이</strong>까지 침투시킵니다.
             </p>
             <div className="flex flex-wrap gap-2 relative z-10">
                <span className="px-3 py-1 bg-white border border-stone-200 rounded-full text-xs font-bold text-stone-400">일반 기기: 피부 미용</span>
                <span className="px-3 py-1 bg-nobel-dark text-white rounded-full text-xs font-bold shadow-sm">헬리오스: 심부 장기/관절/뼈 치유</span>
             </div>
          </div>

          {/* CTA */}
          <div className="text-center pt-4">
             <p className="text-stone-500 text-sm italic mb-4">단순한 찜질이 아닌, 과학적으로 설계된 정밀 테라피.</p>
             <a href="#lounge" className="inline-flex items-center gap-2 text-nobel-accent font-bold text-sm uppercase tracking-widest hover:text-nobel-dark transition-colors border-b border-nobel-accent pb-0.5">
                체험 예약하기 <ArrowDown size={14} />
             </a>
          </div>
        </div>
      </div>

      {/* Section 2: Interactive Penetration Depth */}
      <div className="p-10 border-b border-stone-100 bg-[#FDFBF9]">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-white font-serif font-bold">2</div>
          <h4 className="text-2xl font-bold text-[#2D2424]">피부 침투 깊이 시뮬레이션</h4>
        </div>
        <p className="text-stone-500 mb-8 leading-relaxed text-sm max-w-3xl">
          아래 시뮬레이터를 통해 <strong>빛의 파장(Wavelength)</strong>과 <strong>출력(Power)</strong>에 따른 피부 침투 깊이의 차이를 직접 확인해보세요.
          헬리오스타의 고출력 NIR 모드는 근육과 뼈까지 도달합니다.
        </p>

        <InteractivePenetrationDemo />
      </div>

      {/* Section 3: Cellular Effects */}
      <div className="p-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center text-white font-serif font-bold">3</div>
          <h4 className="text-2xl font-bold text-[#2D2424]">세포 단위 효과 (Mechanism)</h4>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-white p-6 rounded-2xl">
            {/* Mitochondria Diagram */}
            <div className="relative w-48 h-32 bg-red-50 border-2 border-red-100 rounded-[40%_60%_50%_50%/50%] flex items-center justify-center shadow-inner overflow-hidden">
                {/* Cristae */}
                <svg className="w-full h-full absolute inset-0 p-4 opacity-20" viewBox="0 0 100 60">
                   <path d="M10,30 Q30,10 50,30 T90,30" fill="none" stroke="#EF4444" strokeWidth="2" />
                   <path d="M20,40 Q40,20 60,40 T80,20" fill="none" stroke="#EF4444" strokeWidth="2" />
                </svg>
                
                {/* Light Input */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex flex-col items-center">
                    <Sun size={24} className="text-amber-500 animate-pulse" />
                    <ArrowDown size={16} className="text-amber-400" />
                </div>
                
                <div className="z-10 text-center relative">
                    <div className="text-[10px] font-bold text-red-800 uppercase tracking-wider">Mitochondria</div>
                    <div className="text-[8px] text-red-600 mt-0.5">Cytochrome C<br/>Oxidase Activation</div>
                </div>
            </div>

            {/* Process Flow */}
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
                <div className="bg-stone-50 p-5 rounded-xl border border-stone-100 text-center group hover:bg-amber-50 hover:border-amber-100 transition-all cursor-default">
                    <div className="w-10 h-10 mx-auto bg-amber-100 rounded-full flex items-center justify-center mb-3 group-hover:bg-amber-200 group-hover:scale-110 transition-all">
                       <Zap size={20} className="text-amber-600" />
                    </div>
                    <h5 className="font-bold text-stone-800 mb-1">ATP 생성 폭발</h5>
                    <p className="text-xs text-stone-500">세포 에너지원<br/>생산량 30%↑</p>
                </div>

                <div className="bg-stone-50 p-5 rounded-xl border border-stone-100 text-center group hover:bg-red-50 hover:border-red-100 transition-all cursor-default">
                    <div className="w-10 h-10 mx-auto bg-red-100 rounded-full flex items-center justify-center mb-3 group-hover:bg-red-200 group-hover:scale-110 transition-all">
                       <Droplets size={20} className="text-red-600" />
                    </div>
                    <h5 className="font-bold text-stone-800 mb-1">혈류 개선 (NO)</h5>
                    <p className="text-xs text-stone-500">산화질소 생성으로<br/>혈관 확장</p>
                </div>

                <div className="bg-stone-50 p-5 rounded-xl border border-stone-100 text-center group hover:bg-blue-50 hover:border-blue-100 transition-all cursor-default">
                    <div className="w-10 h-10 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-3 group-hover:bg-blue-200 group-hover:scale-110 transition-all">
                       <Shield size={20} className="text-blue-600" />
                    </div>
                    <h5 className="font-bold text-stone-800 mb-1">염증 감소</h5>
                    <p className="text-xs text-stone-500">활성산소 억제 및<br/>세포 재생</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

// --- NETWORK VALUE INFOGRAPHIC ---
export const NetworkValueInfographic: React.FC = () => {
  const [stage, setStage] = useState(0);
  // Stages: 0: 10 Users, 1: 100 Users, 2: 10,000 Users, 3: 100,000 Users

  const stages = [
    { label: '초기 단계 (10명)', users: 10, connections: 45, value: '기반 구축', multiplier: '1x' },
    { label: '확장 단계 (100명)', users: 100, connections: 4950, value: '데이터 축적', multiplier: '10x' },
    { label: '성장 단계 (1만명)', users: 10000, connections: '5천만+', value: 'AI 고도화', multiplier: '100x' },
    { label: '대중화 (10만명)', users: 100000, connections: '50억+', value: '플랫폼 완성', multiplier: '1000x' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStage(prev => (prev + 1) % 4);
    }, 4000); 
    return () => clearInterval(interval);
  }, []);

  const nodeCount = [6, 12, 24, 48][stage];
  
  const nodes = Array.from({ length: nodeCount }).map((_, i) => {
    const angle = (i / nodeCount) * 2 * Math.PI;
    const radius = 110 + Math.sin(i * 132) * 20 + (stage * 10); 
    return {
      id: i,
      x: Math.cos(angle) * radius + 50,
      y: Math.sin(angle) * radius + 50,
      delay: i * 0.02
    };
  });

  return (
    <div className="w-full max-w-5xl mx-auto bg-[#0F172A] rounded-2xl overflow-hidden shadow-2xl border border-slate-700 text-white font-sans">
      {/* Header */}
      <div className="p-6 border-b border-slate-800 flex flex-col md:flex-row justify-between items-center bg-slate-900/80 backdrop-blur gap-4">
        <div>
          <h3 className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            바이오 데이터 네트워크의 기하급수적 가치 증가
          </h3>
          <p className="text-slate-400 text-xs md:text-sm mt-1 flex items-center gap-2">
            <TrendingUp size={14} className="text-cyan-400"/>
            Metcalfe's Law: Network Value ∝ n²
          </p>
        </div>
        {/* Stage Progress Indicators */}
        <div className="flex items-center gap-2">
           {stages.map((s, i) => (
             <button 
                key={i}
                onClick={() => setStage(i)}
                className={`h-2 rounded-full transition-all duration-500 cursor-pointer hover:opacity-80 ${i === stage ? 'bg-cyan-500 w-12 shadow-[0_0_10px_rgba(6,182,212,0.5)]' : 'bg-slate-700 w-8'}`} 
                title={s.label}
             />
           ))}
        </div>
      </div>

      <div className="flex flex-col md:flex-row min-h-[450px]">
        {/* Visualization Area */}
        <div className="relative w-full md:w-2/3 bg-[#0B1120] overflow-hidden flex items-center justify-center p-4">
           {/* Background Grid */}
           <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#22d3ee_1px,transparent_1px)] [background-size:30px_30px]"></div>
           
           <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
               {/* Connecting Lines Layer */}
               <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
                 <defs>
                   <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                     <stop offset="0%" stopColor="rgba(6,182,212,0.1)" />
                     <stop offset="50%" stopColor="rgba(6,182,212,0.4)" />
                     <stop offset="100%" stopColor="rgba(6,182,212,0.1)" />
                   </linearGradient>
                 </defs>
                 <g style={{ transform: 'translate(50%, 50%)' }}>
                    {nodes.map((node, i) => (
                       <motion.line
                         key={`line-${i}`}
                         x1="0" y1="0"
                         x2={node.x * 2} 
                         y2={node.y * 2}
                         stroke="url(#lineGradient)"
                         strokeWidth={stage >= 3 ? 0.5 : 1.5}
                         initial={{ pathLength: 0, opacity: 0 }}
                         animate={{ pathLength: 1, opacity: 1 }}
                         transition={{ duration: 0.8 }}
                       />
                    ))}
                 </g>
               </svg>

               {/* Central Hub Node */}
               <motion.div 
                 className="absolute z-20 w-24 h-24 bg-slate-900 rounded-full border-2 border-cyan-500 shadow-[0_0_40px_rgba(6,182,212,0.3)] flex items-center justify-center group cursor-pointer"
                 whileHover={{ scale: 1.1 }}
                 animate={{ 
                    boxShadow: ['0 0 20px rgba(6,182,212,0.2)', '0 0 50px rgba(6,182,212,0.6)', '0 0 20px rgba(6,182,212,0.2)']
                 }}
                 transition={{ repeat: Infinity, duration: 3 }}
               >
                  <div className="text-center relative z-10">
                     <Brain className="w-8 h-8 text-cyan-400 mx-auto mb-1" />
                     <div className="text-[9px] font-bold text-cyan-100 uppercase tracking-wider">Helios<br/>Platform</div>
                  </div>
                  {/* Pulse rings */}
                  <div className="absolute inset-0 rounded-full border border-cyan-500/30 animate-ping opacity-20"></div>
               </motion.div>

               {/* Satellite Nodes */}
               <div className="absolute inset-0" style={{ transform: 'translate(50%, 50%)' }}>
                   {nodes.map((node) => (
                     <motion.div
                       key={`${stage}-${node.id}`}
                       className="absolute flex flex-col items-center justify-center"
                       style={{ 
                           left: node.x * 2, 
                           top: node.y * 2,
                           marginLeft: '-6px', 
                           marginTop: '-6px' 
                       }}
                       initial={{ scale: 0, opacity: 0 }}
                       animate={{ scale: 1, opacity: 1 }}
                       transition={{ delay: node.delay, duration: 0.4, type: "spring" }}
                     >
                        <div className={`rounded-full shadow-[0_0_10px_rgba(34,211,238,0.8)] z-10 ${stage >= 3 ? 'w-2 h-2 bg-cyan-300' : 'w-4 h-4 bg-cyan-500 border-2 border-slate-900'}`}></div>
                        {stage < 2 && (
                            <span className="absolute top-4 text-[8px] text-cyan-200/70 whitespace-nowrap px-1.5 py-0.5 bg-slate-900/80 rounded border border-cyan-900/50 backdrop-blur-sm">
                                User
                            </span>
                        )}
                     </motion.div>
                   ))}
               </div>
           </div>
        </div>

        {/* Info Panel */}
        <div className="w-full md:w-1/3 p-6 md:p-8 bg-slate-800 border-l border-slate-700 flex flex-col justify-center gap-8">
            <div>
               <div className="flex items-center gap-2 mb-2">
                   <div className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 text-[10px] font-bold uppercase tracking-widest border border-cyan-500/30">
                       Growth Stage {stage + 1}
                   </div>
               </div>
               <motion.h4 
                 key={stage}
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 className="text-3xl font-bold text-white mb-1"
               >
                  {stages[stage].label}
               </motion.h4>
               <p className="text-slate-400 text-sm">{stages[stage].value} 단계 진입</p>
            </div>

            <div className="space-y-4">
               <div className="bg-slate-700/30 p-4 rounded-xl border border-slate-600/50 hover:border-cyan-500/30 transition-colors">
                  <div className="flex items-center gap-2 text-cyan-300 text-xs font-bold uppercase mb-2">
                     <Share2 size={14} />
                     <span>Total Connections</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                      <motion.div 
                        key={`conn-${stage}`}
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }}
                        className="text-2xl font-mono font-bold text-white"
                      >
                         {stages[stage].connections}
                      </motion.div>
                      <span className="text-[10px] text-slate-500">links</span>
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1 font-mono">Formula: n(n-1)/2</div>
               </div>

               <div className="bg-slate-700/30 p-4 rounded-xl border border-slate-600/50 hover:border-yellow-500/30 transition-colors">
                  <div className="flex items-center gap-2 text-yellow-400 text-xs font-bold uppercase mb-2">
                     <Database size={14} />
                     <span>Data Value Multiplier</span>
                  </div>
                  <motion.div 
                    key={`val-${stage}`}
                    initial={{ scale: 0.9 }} 
                    animate={{ scale: 1 }}
                    className="text-2xl font-mono font-bold text-white"
                  >
                     {stages[stage].multiplier}
                  </motion.div>
                  <div className="w-full bg-slate-600 h-1 mt-3 rounded-full overflow-hidden">
                      <motion.div 
                         className="bg-yellow-400 h-full"
                         initial={{ width: 0 }}
                         animate={{ width: `${((stage + 1) / 4) * 100}%` }}
                      />
                  </div>
               </div>
               
               <div className="bg-slate-700/30 p-4 rounded-xl border border-slate-600/50">
                   <div className="flex items-center gap-2 text-green-400 text-xs font-bold uppercase mb-2">
                       <Zap size={14} />
                       <span>Technology</span>
                   </div>
                   <div className="space-y-1">
                       <div className="flex items-center gap-2 text-xs text-slate-300">
                           <div className="w-1 h-1 rounded-full bg-green-400"></div>
                           실시간 ECG 모니터링
                       </div>
                       <div className="flex items-center gap-2 text-xs text-slate-300">
                           <div className="w-1 h-1 rounded-full bg-green-400"></div>
                           Cross-referencing Analytics
                       </div>
                   </div>
               </div>
            </div>
            
            <div className="pt-4 border-t border-slate-700 text-center">
                <div className="inline-block px-3 py-1 rounded-full bg-slate-900 border border-slate-600 text-[10px] text-slate-400">
                    <span className="text-cyan-400 font-bold mr-1">Forecast:</span>
                    5년 내 10배 이상 성장 전망
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

// --- DEPIN NETWORK DIAGRAM (SIMPLE) ---
export const DePINNetworkDiagram: React.FC = () => {
  return null; 
};

// --- FEDERATED LEARNING DIAGRAM ---
export const FederatedLearningDiagram: React.FC = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
        setStep(s => (s + 1) % 4);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center p-8 bg-[#F9F5F2] rounded-xl border border-stone-100 my-8">
      <h3 className="font-serif text-xl mb-4 text-nobel-dark">AI 정밀 진단 & 개인화 프로세스</h3>
      <p className="text-sm text-stone-600 mb-6 text-center max-w-md break-keep">
        ECG, 혈액, 음성 데이터를 NPU로 현장 분석하고, 개인 맞춤형 치료 프로토콜을 생성합니다.
      </p>

      <div className="relative w-full max-w-lg h-56 bg-white rounded-lg shadow-sm overflow-hidden mb-6 border border-stone-100 flex items-center justify-center gap-6 p-4">
        <div className="flex flex-col items-center gap-2 z-10">
            <div className={`w-16 h-16 rounded-lg border-2 flex flex-col items-center justify-center transition-colors duration-500 ${step === 0 ? 'border-nobel-dark bg-stone-100' : 'border-stone-200 bg-stone-50'}`}>
                <Activity size={24} className={step === 0 ? 'text-nobel-dark' : 'text-stone-300'} />
            </div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500">생체 측정</span>
        </div>

        <motion.div animate={{ opacity: step >= 1 ? 1 : 0.3, x: step >= 1 ? 0 : -5 }}>→</motion.div>

        <div className="flex flex-col items-center gap-2 z-10">
             <div className={`w-20 h-20 rounded-xl border-2 flex flex-col items-center justify-center gap-2 transition-colors duration-500 relative overflow-hidden ${step === 1 ? 'border-[#D4A373] bg-nobel-dark text-white' : 'border-stone-200 bg-stone-50'}`}>
                <Cpu size={24} className={step === 1 ? 'text-[#E6B8A2] animate-pulse' : 'text-stone-300'} />
                {step === 1 && <span className="text-[8px] text-[#E6B8A2] absolute bottom-2">Analyzing...</span>}
             </div>
             <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500">AI 진단</span>
        </div>

        <motion.div animate={{ opacity: step >= 2 ? 1 : 0.3, x: step >= 2 ? 0 : -5 }}>→</motion.div>

        <div className="flex flex-col items-center gap-2 z-10">
            <div className={`w-16 h-16 rounded-lg border-2 flex flex-col items-center justify-center transition-colors duration-500 ${step === 2 ? 'border-[#E6B8A2] bg-[#FFFBF9]' : 'border-stone-200 bg-stone-50'}`}>
                 <Smartphone size={20} className={step === 2 ? 'text-[#D4A373]' : 'text-stone-300'} />
            </div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500">맞춤 제안</span>
        </div>

         <motion.div animate={{ opacity: step >= 3 ? 1 : 0.3, x: step >= 3 ? 0 : -5 }}>→</motion.div>

         <div className="flex flex-col items-center gap-2 z-10">
            <div className={`w-16 h-16 rounded-lg border-2 flex flex-col items-center justify-center transition-colors duration-500 ${step === 3 ? 'border-green-500 bg-green-50' : 'border-stone-200 bg-stone-50'}`}>
                 <HeartPulse size={20} className={step === 3 ? 'text-green-600' : 'text-stone-300'} />
            </div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500">치료/회복</span>
        </div>
      </div>

      <div className="flex gap-2">
          {['측정', '분석', '가이드', '치료'].map((label, s) => (
              <div key={s} className={`flex flex-col items-center gap-1`}>
                  <div className={`h-1 rounded-full transition-all duration-300 ${step === s ? 'w-12 bg-[#D4A373]' : 'w-2 bg-stone-300'}`}></div>
              </div>
          ))}
      </div>
    </div>
  );
};

// --- REVENUE GROWTH DASHBOARD ---
export const RevenueGrowthDashboard: React.FC = () => {
    return (
        <div className="w-full max-w-6xl mx-auto bg-white rounded-2xl shadow-xl border border-stone-200 overflow-hidden font-sans text-slate-800">
            {/* Header - Professional Financial Look */}
            <div className="px-8 py-6 border-b border-stone-100 bg-slate-900 text-white flex justify-between items-center">
                <div>
                    <h3 className="text-xl font-bold font-serif tracking-wide text-[#E6B8A2]">FY2024-2025 Revenue Bridge</h3>
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">Consolidated Financial Performance</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="px-3 py-1 bg-emerald-900/50 border border-emerald-500/30 rounded text-emerald-400 text-xs font-bold flex items-center gap-1">
                        <TrendingUp size={12}/> YoY +1,160%
                    </div>
                    <div className="text-right">
                         <div className="text-2xl font-bold leading-none">₩2.86B</div>
                         <div className="text-[10px] text-slate-400">FY2025 Forecast</div>
                    </div>
                </div>
            </div>

            <div className="p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 bg-slate-50/50">
                
                {/* Left: Stacked Bar Comparison (2024 vs 2025) - Spans 7 cols */}
                <div className="lg:col-span-7 bg-white p-6 rounded-xl border border-stone-100 shadow-sm relative">
                    <div className="flex justify-between items-center mb-6">
                        <h4 className="text-sm font-bold text-slate-700 flex items-center gap-2">
                            <BarChart3 size={16} className="text-slate-400"/>
                            Revenue Growth
                        </h4>
                        <div className="flex gap-3 text-[10px]">
                            <div className="flex items-center gap-1"><div className="w-2 h-2 bg-[#0F172A]"></div>Device</div>
                            <div className="flex items-center gap-1"><div className="w-2 h-2 bg-[#10B981]"></div>Lounge</div>
                            <div className="flex items-center gap-1"><div className="w-2 h-2 bg-[#D4A373]"></div>Platform</div>
                        </div>
                    </div>

                    <div className="flex items-end h-64 gap-12 relative pl-8 pb-6 border-l border-b border-stone-200">
                         {/* Y-Axis Labels */}
                         <div className="absolute left-0 top-0 bottom-6 flex flex-col justify-between text-[9px] text-stone-400 -ml-6 py-1">
                            <span>30억</span>
                            <span>20억</span>
                            <span>10억</span>
                            <span>0</span>
                         </div>
                         
                         {/* Grid Lines */}
                         <div className="absolute inset-0 flex flex-col justify-between pointer-events-none z-0 pb-6 pl-0 pr-0 opacity-20">
                             <div className="w-full border-t border-stone-300 h-0"></div>
                             <div className="w-full border-t border-stone-300 h-0"></div>
                             <div className="w-full border-t border-stone-300 h-0"></div>
                             <div className="w-full h-0"></div>
                         </div>

                         {/* 2024 Bar */}
                         <div className="w-24 relative group flex flex-col-reverse h-full justify-end">
                             {/* Tooltip */}
                             <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                                 Total: 2.27억
                             </div>
                             
                             <div className="w-full bg-[#D4A373] h-[4%] relative border-t border-white/20 opacity-80"></div> {/* Platform 9M */}
                             <div className="w-full bg-[#10B981] h-[48%] relative border-t border-white/20 opacity-80"></div> {/* Lounge 109M */}
                             <div className="w-full bg-[#0F172A] h-[48%] relative opacity-80"></div> {/* Device 109M */}
                             
                             <div className="absolute -bottom-8 left-0 right-0 text-center">
                                <div className="text-sm font-bold text-slate-700">2024</div>
                                <div className="text-[10px] text-slate-400">2.27억</div>
                             </div>
                         </div>

                         {/* Growth Arrow */}
                         <div className="flex-1 pb-12 flex items-center justify-center">
                              <div className="flex flex-col items-center">
                                  <div className="text-emerald-600 text-xs font-bold mb-1">+1,200%</div>
                                  <div className="h-px w-full bg-emerald-200 relative">
                                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-1 bg-emerald-500 rounded-full"></div>
                                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1 bg-emerald-500 rounded-full"></div>
                                  </div>
                              </div>
                         </div>

                         {/* 2025 Bar */}
                         <div className="w-24 relative group flex flex-col-reverse h-full justify-end">
                              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg animate-bounce z-20">
                                 28.6억
                             </div>
                             <div className="w-full bg-[#D4A373] h-[10%] relative border-t border-white/20"></div> {/* Platform */}
                             <div className="w-full bg-[#10B981] h-[40%] relative border-t border-white/20"></div> {/* Lounge */}
                             <div className="w-full bg-[#0F172A] h-[50%] relative"></div> {/* Device */}
                             
                             <div className="absolute -bottom-8 left-0 right-0 text-center">
                                <div className="text-sm font-bold text-slate-700">2025</div>
                                <div className="text-[10px] text-slate-400">Forecast</div>
                             </div>
                         </div>
                    </div>
                </div>

                {/* Right: 2025 Composition & Key Metrics - Spans 5 cols */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                    {/* Donut Chart */}
                    <div className="bg-white p-6 rounded-xl border border-stone-100 shadow-sm flex flex-col items-center justify-center flex-1">
                         <h4 className="text-sm font-bold text-slate-700 w-full mb-4 flex items-center gap-2">
                            <PieChart size={16} className="text-slate-400"/>
                            2025 Revenue Mix
                        </h4>
                        <div className="flex items-center gap-6">
                            <div className="relative w-32 h-32">
                                <svg viewBox="0 0 100 100" className="transform -rotate-90 w-full h-full">
                                    {/* Device 50% */}
                                    <circle cx="50" cy="50" r="40" fill="transparent" stroke="#0F172A" strokeWidth="16" strokeDasharray="125.6 251.2" strokeDashoffset="0" />
                                    {/* Lounge 40% */}
                                    <circle cx="50" cy="50" r="40" fill="transparent" stroke="#10B981" strokeWidth="16" strokeDasharray="100.48 251.2" strokeDashoffset="-125.6" />
                                    {/* Platform 10% */}
                                    <circle cx="50" cy="50" r="40" fill="transparent" stroke="#D4A373" strokeWidth="16" strokeDasharray="25.12 251.2" strokeDashoffset="-226.08" />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-[10px] text-slate-400 uppercase">Total</span>
                                    <span className="text-sm font-bold text-slate-800">28.6억</span>
                                </div>
                            </div>
                            <div className="space-y-3 text-xs">
                                <div className="flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#0F172A]"></div> <span className="text-slate-600">Device</span></div>
                                    <span className="font-bold">50%</span>
                                </div>
                                <div className="flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#10B981]"></div> <span className="text-slate-600">Lounge</span></div>
                                    <span className="font-bold">40%</span>
                                </div>
                                 <div className="flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#D4A373]"></div> <span className="text-slate-600">Platform</span></div>
                                    <span className="font-bold">10%</span>
                                </div>
                            </div>
                        </div>
                    </div>

                     {/* Long Term Projection */}
                     <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 text-white flex-1 flex flex-col justify-center relative overflow-hidden">
                         <div className="absolute right-0 top-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none"></div>
                         <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                            <LineChart size={14} /> 2030 Vision
                         </h4>
                         <div className="flex items-end justify-between">
                             <div>
                                 <div className="text-3xl font-serif font-bold text-[#D4A373]">1,800억</div>
                                 <div className="text-[10px] text-slate-400 mt-1">Revenue Target</div>
                             </div>
                             <div className="text-right">
                                 <div className="text-xl font-bold text-emerald-400">63x</div>
                                 <div className="text-[10px] text-slate-400 mt-1">Growth vs 2025</div>
                             </div>
                         </div>
                         {/* Mini Sparkline */}
                         <div className="mt-4 h-1 w-full bg-slate-800 rounded-full overflow-hidden flex">
                             <div className="w-[5%] bg-slate-600 h-full"></div>
                             <div className="w-[15%] bg-emerald-900 h-full"></div>
                             <div className="w-[80%] bg-gradient-to-r from-emerald-900 to-[#D4A373] h-full"></div>
                         </div>
                     </div>
                </div>
            </div>
        </div>
    );
};

// Icon helper for diagrams
const StarIcon = ({ size, className }: { size: number, className?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
    </svg>
);

// --- VALUATION GROWTH CHART ---
export const ValuationGrowthDiagram: React.FC = () => {
    return (
        <div className="flex flex-col gap-8 items-center p-8 bg-white text-nobel-dark rounded-xl my-8 border border-stone-100 shadow-lg">
            <div className="w-full text-left">
                <h3 className="font-serif text-2xl mb-2 text-nobel-dark">기업가치 성장 로드맵 (J-Curve)</h3>
                <p className="text-stone-500 text-sm mb-6 leading-relaxed break-keep">
                    하드웨어 보급 확대에 따른 데이터 매출의 기하급수적 증가로 2030년 <strong>1.8조 원(Unicorn)</strong> 기업가치를 달성합니다.
                </p>
            </div>
            
            <div className="relative w-full h-64 flex items-end justify-between gap-2 px-4 border-l border-b border-stone-200">
                {[
                    { year: '2025', val: 500, height: '10%' }, 
                    { year: '2026', val: 1500, height: '20%' }, 
                    { year: '2027', val: 3500, height: '35%' }, 
                    { year: '2028', val: 6000, height: '50%' }, 
                    { year: '2029', val: 10000, height: '75%' }, 
                    { year: '2030', val: 18000, height: '100%' } 
                ].map((data, i) => (
                    <div key={i} className="flex flex-col items-center justify-end h-full w-1/6 group relative">
                        <motion.div 
                            className="w-full max-w-[40px] bg-gradient-to-t from-[#E6B8A2] to-[#D4A373] rounded-t-md relative"
                            initial={{ height: 0 }}
                            whileInView={{ height: data.height }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: i * 0.1 }}
                        >
                            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-[10px] font-bold text-nobel-dark opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                {data.val >= 10000 ? `${(data.val/10000).toFixed(1)}조` : `${data.val}억`}
                            </div>
                        </motion.div>
                        <div className="mt-2 text-xs text-stone-500 font-medium">{data.year}</div>
                    </div>
                ))}
                
                <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible top-[-2px] left-[15px]">
                    <motion.path 
                        d="M 20 230 Q 100 220, 180 180 T 340 110 T 500 0"
                        fill="none"
                        stroke="#D4A373"
                        strokeWidth="2"
                        strokeDasharray="5 5"
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 0.5 }}
                        viewport={{ once: true }}
                        transition={{ duration: 2, delay: 0.5 }}
                    />
                </svg>
            </div>
            
            <div className="flex gap-4 text-xs">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-[#D4A373] rounded-sm"></div> 기업가치
                </div>
                 <div className="flex items-center gap-2">
                    <div className="w-6 h-0.5 border-t border-dashed border-[#D4A373]"></div> 성장 추세
                </div>
            </div>
        </div>
    )
};

export const FinancialGrowthChart: React.FC = () => {
    return null; 
}
