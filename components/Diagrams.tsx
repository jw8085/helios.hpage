
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, Cpu, Lock, Server, Globe, DollarSign, TrendingUp, HeartPulse, Smartphone } from 'lucide-react';

// --- DePIN NETWORK DIAGRAM (Bio-Data Network) ---
export const DePINNetworkDiagram: React.FC = () => {
  // Grid of nodes representing Heliostar Users
  const [activeNodes, setActiveNodes] = useState<number[]>([]);
  const [packets, setPackets] = useState<{from: number, to: number, id: number}[]>([]);

  const nodes = [
    { id: 0, x: '20%', y: '20%', type: 'user' }, { id: 1, x: '50%', y: '15%', type: 'user' }, { id: 2, x: '80%', y: '20%', type: 'user' },
    { id: 3, x: '15%', y: '50%', type: 'user' }, { id: 4, x: '50%', y: '50%', type: 'hub' }, { id: 5, x: '85%', y: '50%', type: 'user' },
    { id: 6, x: '20%', y: '80%', type: 'user' }, { id: 7, x: '50%', y: '85%', type: 'user' }, { id: 8, x: '80%', y: '80%', type: 'user' },
  ];

  // Simulating Data Collection
  useEffect(() => {
    const interval = setInterval(() => {
        // Randomly activate a user node (measuring vitals)
        const source = [0,1,2,3,5,6,7,8][Math.floor(Math.random() * 8)];
        setActiveNodes(prev => [...prev.slice(-5), source]);

        // Send packet to Center Hub (Data Platform) or Mesh
        const target = 4; 
        const packetId = Date.now();
        setPackets(prev => [...prev, {from: source, to: target, id: packetId}]);
        setTimeout(() => {
            setPackets(prev => prev.filter(p => p.id !== packetId));
            setActiveNodes(prev => [...prev, 4]); // Activate hub briefly
        }, 800);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center p-8 bg-white rounded-xl shadow-sm border border-stone-100 my-8">
      <h3 className="font-serif text-xl mb-4 text-nobel-dark">바이오 데이터 네트워크 시각화</h3>
      <p className="text-sm text-stone-500 mb-6 text-center max-w-md break-keep">
        각 <strong>헬리오스타</strong> 기기가 사용자 생체 데이터를 수집하여 분산 네트워크에 기여합니다. 중앙 노드는 데이터 가치를 검증하고 토큰 보상을 분배합니다.
      </p>
      
      <div className="relative w-full max-w-sm h-80 bg-[#FFFBF9] rounded-lg border border-stone-200 p-4 overflow-hidden">
         {/* Grid Background */}
         <div className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(#D4A373_1px,transparent_1px)] [background-size:16px_16px]"></div>

         {/* Packets (Lines) */}
         {packets.map(p => {
             const startNode = nodes[p.from];
             const endNode = nodes[p.to];
             return (
                 <motion.div
                    key={p.id}
                    className="absolute h-0.5 bg-[#E6B8A2] z-0 origin-left"
                    initial={{ 
                        left: startNode.x, 
                        top: startNode.y, 
                        width: 0,
                        opacity: 0.8
                    }}
                    animate={{ 
                        width: '100%', 
                        opacity: 0
                    }}
                    style={{
                        width: Math.sqrt(Math.pow(parseFloat(endNode.x) - parseFloat(startNode.x), 2) + Math.pow(parseFloat(endNode.y) - parseFloat(startNode.y), 2)), 
                        transform: `rotate(${Math.atan2(parseFloat(endNode.y) - parseFloat(startNode.y), parseFloat(endNode.x) - parseFloat(startNode.x))}rad)` 
                    }}
                    transition={{ duration: 0.8 }}
                 />
             )
         })}

         {/* Nodes */}
         {nodes.map(node => (
             <motion.div
                key={`node-${node.id}`}
                className={`absolute w-10 h-10 -ml-5 -mt-5 rounded-full border-2 flex items-center justify-center z-10 transition-colors duration-300 bg-white border-stone-200 shadow-sm`}
                animate={{
                    borderColor: activeNodes.includes(node.id) ? '#E6B8A2' : '#e7e5e4',
                    scale: activeNodes.includes(node.id) ? 1.15 : 1,
                    boxShadow: activeNodes.includes(node.id) ? '0 0 15px rgba(230,184,162,0.6)' : '0 1px 2px rgba(0,0,0,0.1)'
                }}
                style={{ left: node.x, top: node.y }}
             >
                {node.type === 'hub' ? 
                    <Globe size={18} className="text-[#D4A373]" /> : 
                    <HeartPulse size={16} className={activeNodes.includes(node.id) ? "text-[#E6B8A2]" : "text-stone-400"} />
                }
             </motion.div>
         ))}
      </div>

      <div className="mt-6 flex items-center gap-4 text-xs font-mono text-stone-500">
          <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-white border-2 border-[#E6B8A2]"></div> 활성 사용자</div>
          <div className="flex items-center gap-1"><div className="w-8 h-0.5 bg-[#E6B8A2]"></div> 데이터 기여</div>
      </div>
    </div>
  );
};

// --- FEDERATED LEARNING / DIAGNOSIS DIAGRAM ---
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
        
        {/* Step 1: Data Input */}
        <div className="flex flex-col items-center gap-2 z-10">
            <div className={`w-16 h-16 rounded-lg border-2 flex flex-col items-center justify-center transition-colors duration-500 ${step === 0 ? 'border-nobel-dark bg-stone-100' : 'border-stone-200 bg-stone-50'}`}>
                <Activity size={24} className={step === 0 ? 'text-nobel-dark' : 'text-stone-300'} />
            </div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500">생체 측정</span>
        </div>

        {/* Arrow */}
        <motion.div animate={{ opacity: step >= 1 ? 1 : 0.3, x: step >= 1 ? 0 : -5 }}>→</motion.div>

        {/* Step 2: NPU Analysis */}
        <div className="flex flex-col items-center gap-2 z-10">
             <div className={`w-20 h-20 rounded-xl border-2 flex flex-col items-center justify-center gap-2 transition-colors duration-500 relative overflow-hidden ${step === 1 ? 'border-[#D4A373] bg-nobel-dark text-white' : 'border-stone-200 bg-stone-50'}`}>
                <Cpu size={24} className={step === 1 ? 'text-[#E6B8A2] animate-pulse' : 'text-stone-300'} />
                {step === 1 && <span className="text-[8px] text-[#E6B8A2] absolute bottom-2">Analyzing...</span>}
             </div>
             <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500">AI 진단</span>
        </div>

        {/* Arrow */}
        <motion.div animate={{ opacity: step >= 2 ? 1 : 0.3, x: step >= 2 ? 0 : -5 }}>→</motion.div>

        {/* Step 3: Protocol Generation */}
        <div className="flex flex-col items-center gap-2 z-10">
            <div className={`w-16 h-16 rounded-lg border-2 flex flex-col items-center justify-center transition-colors duration-500 ${step === 2 ? 'border-[#E6B8A2] bg-[#FFFBF9]' : 'border-stone-200 bg-stone-50'}`}>
                 <Smartphone size={20} className={step === 2 ? 'text-[#D4A373]' : 'text-stone-300'} />
            </div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500">맞춤 제안</span>
        </div>

         {/* Arrow */}
         <motion.div animate={{ opacity: step >= 3 ? 1 : 0.3, x: step >= 3 ? 0 : -5 }}>→</motion.div>

         {/* Step 4: Treatment */}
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

// --- FINANCIAL GROWTH CHART (NEW) ---
export const FinancialGrowthChart: React.FC = () => {
  return (
    <div className="flex flex-col items-center p-8 bg-white rounded-xl shadow-md border border-nobel-gold/30 w-full max-w-lg mx-auto h-full">
        <div className="flex items-center gap-2 mb-2">
            <h3 className="font-serif text-2xl text-nobel-dark">매출 급성장</h3>
            <span className="px-2 py-0.5 bg-stone-100 text-[10px] font-bold text-stone-500 rounded">실제 데이터</span>
        </div>
        <p className="text-sm text-stone-500 mb-8 text-center">
            2024년 초기 매출 대비 2025년 <span className="text-nobel-accent font-bold">1,200% 이상</span> 성장하였습니다.
        </p>

        <div className="relative w-full h-64 flex items-end justify-around px-8 pb-8 border-b border-stone-200">
            {/* Grid Lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none z-0 pb-8">
                {[30, 20, 10, 0].map((val) => (
                    <div key={val} className="w-full border-b border-stone-100 h-0 relative">
                         <span className="absolute -left-8 -top-2 text-xs text-stone-300">{val}억</span>
                    </div>
                ))}
            </div>

            {/* 2024 Bar */}
            <div className="relative z-10 flex flex-col items-center w-24 group">
                <motion.div 
                    className="w-full bg-stone-300 rounded-t-lg relative"
                    initial={{ height: 0 }}
                    whileInView={{ height: `${(2.27 / 30) * 100}%` }} 
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-sm font-bold text-stone-500 bg-white px-2 py-1 rounded shadow-sm border border-stone-100 whitespace-nowrap opacity-100">
                        2.27억
                    </div>
                </motion.div>
                <div className="absolute -bottom-10 text-center w-full">
                     <div className="text-sm font-bold text-stone-500">2024년</div>
                     <div className="text-[10px] text-stone-400">(6개월)</div>
                </div>
            </div>

            {/* 2025 Bar */}
            <div className="relative z-10 flex flex-col items-center w-24 group">
                <motion.div 
                    className="w-full bg-gradient-to-t from-[#E6B8A2] to-[#D4A373] rounded-t-lg relative shadow-[0_0_20px_rgba(212,163,115,0.4)]"
                    initial={{ height: 0 }}
                    whileInView={{ height: `${(28.6 / 30) * 100}%` }} 
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
                >
                    <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 text-lg font-bold text-nobel-accent bg-white px-3 py-1 rounded-full shadow-sm border border-nobel-gold animate-bounce whitespace-nowrap z-20">
                        28.6억!
                    </div>
                </motion.div>
                <div className="absolute -bottom-10 text-center w-full">
                    <div className="text-sm font-bold text-nobel-dark">2025년</div>
                    <div className="text-[10px] text-nobel-accent font-bold">(1~8월)</div>
                </div>
            </div>
        </div>
    </div>
  );
};


// --- VALUATION GROWTH CHART ---
export const ValuationGrowthDiagram: React.FC = () => {
    // Simulated J-Curve Data based on report
    // Years: 2025, 2026, 2027, 2028, 2029, 2030
    // Revenue: 100억 -> 1000억 (10x)
    // Valuation: 500억 -> 1.8조
    
    return (
        <div className="flex flex-col gap-8 items-center p-8 bg-white text-nobel-dark rounded-xl my-8 border border-stone-100 shadow-lg">
            <div className="w-full text-left">
                <h3 className="font-serif text-2xl mb-2 text-nobel-dark">기업가치 성장 로드맵 (J-Curve)</h3>
                <p className="text-stone-500 text-sm mb-6 leading-relaxed break-keep">
                    하드웨어 보급 확대에 따른 데이터 매출의 기하급수적 증가로 2030년 <strong>1.8조 원(Unicorn)</strong> 기업가치를 달성합니다.
                </p>
            </div>
            
            <div className="relative w-full h-64 flex items-end justify-between gap-2 px-4 border-l border-b border-stone-200">
                {/* Data Points */}
                {[
                    { year: '2025', val: 500, height: '10%' }, // Seed/Pre-A
                    { year: '2026', val: 1500, height: '20%' }, // Series A (CES Launch)
                    { year: '2027', val: 3500, height: '35%' }, // Global Expansion
                    { year: '2028', val: 6000, height: '50%' }, // 50K nodes
                    { year: '2029', val: 10000, height: '75%' }, // Pre-IPO
                    { year: '2030', val: 18000, height: '100%' } // Unicorn
                ].map((data, i) => (
                    <div key={i} className="flex flex-col items-center justify-end h-full w-1/6 group relative">
                        {/* Bar */}
                        <motion.div 
                            className="w-full max-w-[40px] bg-gradient-to-t from-[#E6B8A2] to-[#D4A373] rounded-t-md relative"
                            initial={{ height: 0 }}
                            whileInView={{ height: data.height }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: i * 0.1 }}
                        >
                            {/* Value Label */}
                            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-[10px] font-bold text-nobel-dark opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                {data.val >= 10000 ? `${(data.val/10000).toFixed(1)}조` : `${data.val}억`}
                            </div>
                        </motion.div>
                        <div className="mt-2 text-xs text-stone-500 font-medium">{data.year}</div>
                    </div>
                ))}
                
                {/* Trend Line (Approximate SVG overlay) */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible top-[-2px] left-[15px]">
                    <motion.path 
                        d="M 20 230 Q 100 220, 180 180 T 340 110 T 500 0" // Rough Bezier approximation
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
}
