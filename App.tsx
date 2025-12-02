
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { GoogleGenAI } from "@google/genai";
import { NetworkValueInfographic, FederatedLearningDiagram, ValuationGrowthDiagram, RevenueGrowthDashboard, NearInfraredScienceInfographic, HeliosDashboardMockup } from './components/Diagrams';
import { Menu, X, Activity, ShieldCheck, Globe, TrendingUp, Zap, Leaf, Droplets, Wind, Star, Upload, RefreshCcw, Radio, Play, Quote, Timer, TrendingDown, Brain, Smartphone } from 'lucide-react';

// --- Scroll Reveal Component ---
const ScrollReveal: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} 
      className={className}
    >
      {children}
    </motion.div>
  );
};

// --- Live Ticker Component ---
const LiveTicker: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-nobel-dark/95 backdrop-blur-md text-white py-3 z-50 border-t border-white/10 overflow-hidden shadow-2xl">
      <div className="flex items-center">
        <div className="absolute left-0 bg-nobel-dark/95 z-10 px-4 py-1 flex items-center gap-2 h-full border-r border-white/10">
           <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]"></div>
           <span className="text-xs font-bold tracking-widest text-[#E6B8A2]">HELIOS NET</span>
        </div>
        <div className="w-full overflow-hidden whitespace-nowrap flex">
          <div className="animate-ticker flex items-center text-xs font-mono tracking-wider text-stone-300">
             <span className="mx-8 flex items-center gap-2"><Globe size={12} className="text-blue-400"/> ACTIVE NODES: <span className="text-white font-bold">12,405</span></span>
             <span className="mx-8 text-stone-600">|</span>
             <span className="mx-8 flex items-center gap-2"><Activity size={12} className="text-green-400"/> 24H DATA TRANSACTIONS: <span className="text-white font-bold">892,103</span></span>
             <span className="mx-8 text-stone-600">|</span>
             <span className="mx-8 flex items-center gap-2"><Radio size={12} className="text-yellow-400"/> NETWORK HASH RATE: <span className="text-white font-bold">45.2 PH/s</span></span>
             <span className="mx-8 text-stone-600">|</span>
             <span className="mx-8 flex items-center gap-2"><ShieldCheck size={12} className="text-purple-400"/> VALIDATORS ONLINE: <span className="text-white font-bold">1,200</span></span>
             <span className="mx-8 text-stone-600">|</span>
             <span className="mx-8 flex items-center gap-2"><TrendingUp size={12} className="text-[#E6B8A2]"/> HLO TOKEN: <span className="text-white font-bold">$2.45 (+5.2%)</span></span>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Image Uploader Component ---
const ImageUploader: React.FC<{ label: string; aspectClass?: string }> = ({ label, aspectClass = "h-96" }) => {
  const [preview, setPreview] = useState<string | null>(() => {
    try {
      return localStorage.getItem(`helios-img-${label}`);
    } catch {
      return null;
    }
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPreview(result);
        try {
          localStorage.setItem(`helios-img-${label}`, result);
        } catch (err) {
          console.warn("Local storage quota exceeded", err);
        }
      };
      reader.readAsDataURL(file);
    }
    if (e.target) {
        e.target.value = '';
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={`relative ${aspectClass} rounded-3xl overflow-hidden shadow-lg mb-6 border border-stone-200 bg-[#1a1a1a] group transition-all duration-500 hover:shadow-2xl hover:border-[#00f0ff]/30`}>
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        className="hidden" 
      />

      {preview ? (
        <>
          <img src={preview} alt={label} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer backdrop-blur-[2px]" onClick={triggerUpload}>
            <div className="bg-white/20 backdrop-blur-md border border-white/50 text-white px-6 py-3 rounded-full flex items-center gap-2 font-bold hover:bg-white/30 transition-colors shadow-lg">
              <RefreshCcw size={18} />
              사진 변경
            </div>
          </div>
          <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-lg shadow-lg z-10 border border-white/50">
             <span className="text-xs font-bold uppercase tracking-widest text-nobel-dark">{label}</span>
          </div>
        </>
      ) : (
        <div 
          onClick={triggerUpload}
          className="w-full h-full relative flex flex-col items-center justify-center cursor-pointer overflow-hidden"
        >
          <div className="absolute inset-0 animate-holo-grid opacity-30"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-[#1a1a1a] opacity-80"></div>
          
          <div className="relative z-10 w-24 h-24 rounded-full border border-[#00f0ff]/30 flex items-center justify-center mb-6 group-hover:border-[#00f0ff]/80 transition-colors duration-500">
             <div className="absolute inset-0 rounded-full border border-[#00f0ff]/20 animate-[spin_10s_linear_infinite]"></div>
             <div className="absolute inset-2 rounded-full border border-[#00f0ff]/20 animate-[spin_5s_linear_infinite_reverse]"></div>
             <Upload size={28} className="text-[#00f0ff] drop-shadow-[0_0_8px_rgba(0,240,255,0.8)]" />
          </div>

          <span className="font-serif text-xl font-medium text-white z-10 tracking-wide">{label}</span>
          <span className="text-[10px] mt-3 uppercase tracking-[0.2em] text-[#00f0ff]/70 z-10 bg-[#00f0ff]/10 px-3 py-1 rounded-full border border-[#00f0ff]/20">Upload Source</span>
        </div>
      )}
    </div>
  );
};

// --- Hero Video Generator Component ---
const HeroVideoGenerator: React.FC = () => {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);

  const generateVideo = async () => {
    setLoading(true);
    setProgress("Initializing AI Model...");
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      setProgress("Generating 3D Medical Animation (This may take a moment)...");
      
      const prompt = "Cinematic 3D medical animation of near-infrared light therapy. Glowing red and amber light particles penetrate human skin surface, traveling deep through tissue layers to muscle. Final shot shows cellular mitochondria activating with golden energy. Deep red and warm gold color palette on dark background. High-tech, professional medical style.";

      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        config: {
          numberOfVideos: 1,
          resolution: '1080p',
          aspectRatio: '16:9'
        }
      });

      while (!operation.done) {
        setProgress("Rendering 3D Assets & Lighting...");
        await new Promise(resolve => setTimeout(resolve, 5000));
        operation = await ai.operations.getVideosOperation({operation: operation});
      }

      if (operation.response?.generatedVideos?.[0]?.video?.uri) {
        const downloadLink = operation.response.generatedVideos[0].video.uri;
        const videoSrc = `${downloadLink}&key=${process.env.API_KEY}`;
        setVideoUrl(videoSrc);
      } else {
        console.error("No video generated");
        setProgress("Generation failed. Please try again.");
      }
    } catch (error) {
      console.error("Error generating video:", error);
      setProgress("Error occurred. Check console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="absolute inset-0 w-full h-full bg-[#1a1a1a] overflow-hidden">
      {videoUrl ? (
        <video 
          ref={videoRef}
          src={videoUrl} 
          className="w-full h-full object-cover opacity-60" 
          autoPlay 
          loop 
          muted 
          playsInline
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center text-white/50">
             <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579165466741-7f35a4755657?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20"></div>
             
             {!loading ? (
                <button 
                  onClick={generateVideo}
                  className="z-10 flex items-center gap-3 px-8 py-4 bg-nobel-accent/20 hover:bg-nobel-accent/40 border border-nobel-accent/50 backdrop-blur-md rounded-full transition-all duration-300 group"
                >
                  <Play className="w-5 h-5 text-nobel-accent fill-nobel-accent group-hover:scale-110 transition-transform" />
                  <span className="text-nobel-accent font-bold tracking-widest uppercase text-xs">Generate Hero Video</span>
                </button>
             ) : (
               <div className="z-10 flex flex-col items-center gap-4">
                 <div className="w-12 h-12 border-2 border-nobel-accent border-t-transparent rounded-full animate-spin"></div>
                 <span className="text-nobel-accent text-xs font-mono animate-pulse">{progress}</span>
               </div>
             )}
        </div>
      )}
      
      <div className="absolute inset-0 bg-gradient-to-t from-[#FFFBF9] via-transparent to-[#FFFBF9]/30"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#FFFBF9_120%)] opacity-80"></div>
    </div>
  );
};

// --- Customer Success Stories Component ---
const CustomerSuccessStories: React.FC = () => {
  const stories = [
    {
      role: "Corporate Executive",
      profile: "40대 남성, IT 기업 임원",
      challenge: "만성적인 업무 스트레스와 수면 부족으로 인한 컨디션 저하",
      solution: "주 2회 헬리오스타 라운지 심부열 테라피",
      result: "스트레스 수치 38% 감소, 수면 질 개선",
      quote: "바쁜 일정 속에서도 30분의 여유가 삶을 바꿨습니다. 짧은 시간 안에 깊은 휴식을 취할 수 있어 업무 효율까지 높아졌습니다.",
      icon: <Activity className="text-blue-500" size={24} />
    },
    {
      role: "Professional Athlete",
      profile: "30대 여성, 마라톤 선수",
      challenge: "고강도 훈련 후 근육 회복 시간 단축 및 부상 예방 필요",
      solution: "헬리오스타 스마트 링 데이터 + 라운지 병행",
      result: "회복 시간 40% 단축, 경기력 향상",
      quote: "데이터로 확인하는 회복 상태가 훈련 계획에 큰 도움이 됩니다. 헬리오스는 단순한 휴식이 아니라, 다음 경기를 위한 완벽한 준비 과정입니다.",
      icon: <Timer className="text-emerald-500" size={24} />
    },
    {
      role: "Senior Citizen",
      profile: "60대 여성, 관절염 환자",
      challenge: "무릎 통증으로 인한 보행 불편 및 일상생활 제약",
      solution: "3개월 집중 근적외선 치료 프로그램",
      result: "통증 65% 감소, 약물 의존도 감소",
      quote: "약에 의지하지 않고 자연스럽게 좋아진 것이 놀라웠어요. 이제는 손주들과 공원을 산책하는 것이 매일의 즐거움이 되었습니다.",
      icon: <TrendingDown className="text-rose-500" size={24} />
    }
  ];

  return (
    <div className="mt-32">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 mb-4 px-4 py-1 bg-stone-100 rounded-full border border-stone-200 shadow-sm">
            <Star size={12} className="text-nobel-accent fill-nobel-accent" />
            <span className="text-xs font-bold tracking-widest text-stone-500 uppercase">Real Life Impact</span>
        </div>
        <h3 className="font-serif text-4xl md:text-5xl text-nobel-dark mb-4">고객 성공 사례</h3>
        <p className="text-stone-500 font-light">실제 데이터로 증명된 헬리오스의 변화</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stories.map((story, index) => (
          <div key={index} className="bg-white p-8 rounded-[2rem] border border-stone-100 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#F9F5F2] rounded-bl-[100px] -mr-10 -mt-10 transition-transform group-hover:scale-110 duration-700 z-0"></div>
            
            <div className="relative z-10 flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <div className="bg-stone-50 p-4 rounded-2xl border border-stone-100 shadow-sm group-hover:bg-white transition-colors">
                   {story.icon}
                </div>
                <Quote size={32} className="text-stone-200 group-hover:text-nobel-accent transition-colors" />
              </div>

              <div className="mb-6">
                  <h4 className="font-serif text-2xl font-bold text-nobel-dark mb-1">{story.role}</h4>
                  <p className="text-stone-400 text-xs font-medium uppercase tracking-wide">{story.profile}</p>
              </div>

              <div className="space-y-5 mb-8 flex-grow">
                 <div className="relative pl-4 border-l-2 border-stone-200">
                   <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Challenge</span>
                   <p className="text-sm text-stone-600 leading-relaxed font-light">{story.challenge}</p>
                 </div>
                 <div className="relative pl-4 border-l-2 border-nobel-accent">
                   <span className="text-[10px] font-bold text-nobel-accent uppercase tracking-wider block mb-1">Result</span>
                   <p className="text-sm font-bold text-nobel-dark leading-relaxed">{story.result}</p>
                 </div>
              </div>

              <div className="pt-6 border-t border-stone-100 mt-auto">
                <p className="text-stone-600 text-sm italic leading-relaxed">"{story.quote}"</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFBF9] text-nobel-dark selection:bg-nobel-gold selection:text-white font-sans pb-12">
      
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${scrolled ? 'bg-[#FFFBF9]/90 backdrop-blur-xl shadow-sm py-4 border-b border-stone-100' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 bg-nobel-dark rounded-lg flex items-center justify-center text-white font-serif font-bold text-xl shadow-lg group-hover:bg-[#E6B8A2] transition-colors duration-300">H</div>
            <span className={`font-serif font-bold text-lg tracking-wide transition-opacity duration-300 ${scrolled ? 'opacity-100' : 'opacity-0 md:opacity-100'}`}>
              HELIOS <span className="font-normal text-stone-500 text-xs ml-1 tracking-widest">DECENTRALIZED AI</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-stone-600">
            <a href="#vision" onClick={scrollToSection('vision')} className="hover:text-nobel-accent transition-colors cursor-pointer uppercase text-xs tracking-widest">비전</a>
            <a href="#products" onClick={scrollToSection('products')} className="hover:text-nobel-accent transition-colors cursor-pointer uppercase text-xs tracking-widest">솔루션</a>
            <a href="#platform" onClick={scrollToSection('platform')} className="hover:text-nobel-accent transition-colors cursor-pointer uppercase text-xs tracking-widest">플랫폼</a>
            <a href="#lounge" onClick={scrollToSection('lounge')} className="hover:text-nobel-accent transition-colors cursor-pointer uppercase text-xs tracking-widest">라운지 사업</a>
            <a href="#financials" onClick={scrollToSection('financials')} className="hover:text-nobel-accent transition-colors cursor-pointer uppercase font-bold text-nobel-dark text-xs tracking-widest">재무 성과</a>
            <a href="#technology" onClick={scrollToSection('technology')} className="hover:text-nobel-accent transition-colors cursor-pointer uppercase text-xs tracking-widest">기술</a>
            <a href="#investment" onClick={scrollToSection('investment')} className="hover:text-nobel-accent transition-colors cursor-pointer uppercase text-xs tracking-widest">투자 정보</a>
            <a href="#" className="px-6 py-2 bg-nobel-dark text-white rounded-full hover:bg-nobel-accent transition-colors shadow-lg hover:shadow-xl cursor-pointer text-xs font-bold tracking-widest transform hover:-translate-y-0.5 duration-300">
              IR 자료
            </a>
          </div>

          <button className="md:hidden text-nobel-dark p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-[#FFFBF9]/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 text-xl font-serif animate-fade-in">
            <a href="#vision" onClick={scrollToSection('vision')} className="hover:text-nobel-accent transition-colors cursor-pointer uppercase">비전</a>
            <a href="#products" onClick={scrollToSection('products')} className="hover:text-nobel-accent transition-colors cursor-pointer uppercase">솔루션</a>
            <a href="#platform" onClick={scrollToSection('platform')} className="hover:text-nobel-accent transition-colors cursor-pointer uppercase">플랫폼</a>
            <a href="#lounge" onClick={scrollToSection('lounge')} className="hover:text-nobel-accent transition-colors cursor-pointer uppercase">라운지 사업</a>
            <a href="#financials" onClick={scrollToSection('financials')} className="hover:text-nobel-accent transition-colors cursor-pointer uppercase">재무 성과</a>
            <a href="#technology" onClick={scrollToSection('technology')} className="hover:text-nobel-accent transition-colors cursor-pointer uppercase">기술</a>
            <a href="#investment" onClick={scrollToSection('investment')} className="hover:text-nobel-accent transition-colors cursor-pointer uppercase">투자 정보</a>
            <button onClick={() => setMenuOpen(false)} className="px-8 py-3 bg-nobel-dark text-white rounded-full shadow-lg cursor-pointer">
              닫기
            </button>
        </div>
      )}

      <header className="relative h-screen flex items-center justify-center overflow-hidden bg-[#FFFBF9]">
        <HeroVideoGenerator />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative z-10 container mx-auto px-6 text-center mt-12"
        >
          <div className="inline-block mb-6 px-5 py-2 border border-nobel-accent text-nobel-accent text-xs tracking-[0.3em] uppercase font-bold rounded-full backdrop-blur-md bg-white/40 shadow-sm">
            AI × Healthcare × DePIN
          </div>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-9xl font-medium leading-tight md:leading-[1.1] mb-8 text-nobel-dark drop-shadow-sm tracking-tight">
            세계 최초 분산형<br/>
            <span className="italic font-normal bg-gradient-to-r from-nobel-accent to-[#E6B8A2] text-transparent bg-clip-text text-4xl md:text-6xl block mt-4 pb-2">AI 헬스케어 네트워크</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-stone-600 font-light leading-relaxed mb-12 break-keep">
            의료 등급의 근적외선 치료 기술과 NPU 기반 AI 진단을 결합하여, 
            <br className="hidden md:block"/>10만 대 규모의 탈중앙화 데이터 네트워크를 구축합니다.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
             <a href="#vision" onClick={scrollToSection('vision')} className="px-10 py-4 bg-nobel-dark text-white rounded-full hover:bg-[#E6B8A2] hover:text-nobel-dark hover:font-bold transition-all shadow-lg cursor-pointer text-sm tracking-widest uppercase">
                Explore Vision
             </a>
             <a href="#financials" onClick={scrollToSection('financials')} className="px-10 py-4 bg-white/80 backdrop-blur text-nobel-dark border border-stone-200 rounded-full hover:border-nobel-accent hover:bg-white transition-all shadow-sm cursor-pointer text-sm tracking-widest uppercase">
                2025 Performance
             </a>
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-3xl mx-auto border-t border-stone-300/50 pt-10">
             <div className="group cursor-default">
                <div className="text-3xl md:text-5xl font-serif text-nobel-dark mb-2 group-hover:text-nobel-accent transition-colors duration-300">28.6<span className="text-xl">억</span></div>
                <div className="text-[10px] text-stone-500 uppercase tracking-widest">2025 누적 매출 (8월)</div>
             </div>
             <div className="group cursor-default">
                <div className="text-3xl md:text-5xl font-serif text-nobel-dark mb-2 group-hover:text-nobel-accent transition-colors duration-300">10<span className="text-xl">만대</span></div>
                <div className="text-[10px] text-stone-500 uppercase tracking-widest">목표 네트워크 규모</div>
             </div>
             <div className="group cursor-default">
                <div className="text-3xl md:text-5xl font-serif text-nobel-dark mb-2 group-hover:text-nobel-accent transition-colors duration-300">1.8<span className="text-xl">조</span></div>
                <div className="text-[10px] text-stone-500 uppercase tracking-widest">목표 기업가치 (2030)</div>
             </div>
          </div>
        </motion.div>
      </header>

      <main>
        <ScrollReveal>
          <section id="vision" className="py-32 bg-white">
            <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
              <div className="md:col-span-5">
                <div className="inline-block mb-4 text-xs font-bold tracking-widest text-nobel-accent uppercase border-b border-nobel-accent pb-1">Problem & Solution</div>
                <h2 className="font-serif text-5xl mb-8 leading-tight text-nobel-dark">치료와 진단,<br/>그리고 <span className="italic text-[#E6B8A2]">AI</span>의 결합</h2>
                <p className="text-lg text-stone-600 leading-relaxed mb-8 break-keep font-light">
                  기존 헬스케어 기기는 단순 보조 기능에 머물러 있으며, 중앙화된 AI 데이터 센터는 막대한 비용과 비효율을 발생시킵니다.
                </p>
                <p className="text-lg text-nobel-dark leading-relaxed break-keep font-medium">
                  <strong>헬리오스(주)</strong>는 6개 특허 기반의 <strong>'헬리오스타'</strong>와 세계 최초의 <strong>분산형 NPU 네트워크</strong>를 통해, 실질적인 치료 효과를 제공하고 고부가가치 의료 데이터를 생성합니다.
                </p>
              </div>
              <div className="md:col-span-7">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {[
                        { icon: Activity, title: "기능적 한계 극복", desc: "단순 마사지나 온열이 아닌, 근적외선/산화질소(NO) 생성을 통한 실질적 치료 및 세포 재생." },
                        { icon: Zap, title: "비용 효율화", desc: "중앙화된 클라우드 비용을 90% 절감하는 온디바이스 NPU AI 처리 기술." },
                        { icon: ShieldCheck, title: "데이터 주권", desc: "사용자가 자신의 의료 데이터 소유권을 가지며, 제공 시 토큰 보상을 받는 DePIN 생태계." },
                        { icon: TrendingUp, title: "시장 선점", desc: "연 20% 성장하는 디지털 헬스케어 시장에서 독보적인 기술적 해자(Moat) 구축." }
                      ].map((item, i) => (
                        <div key={i} className="p-8 bg-[#F9F5F2] rounded-2xl border border-stone-100 hover:border-nobel-accent/30 transition-colors duration-300 group">
                          <item.icon className="text-nobel-accent mb-5 group-hover:scale-110 transition-transform duration-300" size={36} />
                          <h3 className="font-serif text-xl mb-3 text-nobel-dark">{item.title}</h3>
                          <p className="text-sm text-stone-500 leading-relaxed break-keep">{item.desc}</p>
                        </div>
                      ))}
                  </div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <section id="products" className="py-32 bg-[#FDFBF9] border-t border-stone-100">
              <div className="container mx-auto px-6">
                  <div className="text-center mb-20">
                      <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-400 uppercase">Our Solutions</div>
                      <h2 className="font-serif text-5xl md:text-6xl mb-6 text-nobel-dark">헬리오스타 & 스마트 링</h2>
                      <p className="text-stone-500 max-w-2xl mx-auto text-lg font-light">치료, 진단, 그리고 24시간 케어를 위한 통합 솔루션</p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
                      <div className="order-2 lg:order-1">
                          <ImageUploader label="헬리오스타 로봇" aspectClass="aspect-square" />
                      </div>
                      
                      <div className="order-1 lg:order-2">
                          <h3 className="font-serif text-4xl mb-8 text-nobel-dark">헬리오스타 AI 헬스케어 로봇</h3>
                          <ul className="space-y-8">
                              {[
                                { title: "강력한 치료 (300W 근적외선)", desc: "피부 18cm 깊이까지 침투하여 혈관을 확장하고 세포 재생을 촉진합니다. 통증 완화 및 염증 제거에 탁월합니다." },
                                { title: "AI 정밀 진단", desc: "음성 분석으로 심부전증을 감지하고(92.76% 정확도), 350개 항목의 혈액 분석, 실시간 ECG 모니터링을 수행합니다." },
                                { title: "개인화된 AI 닥터", desc: "사용자의 건강 기록을 학습하여 챗GPT 기반으로 자연스럽게 대화하며 맞춤형 건강 가이드를 제공합니다." }
                              ].map((item, i) => (
                                <li key={i} className="flex gap-6">
                                  <div className="w-14 h-14 rounded-full bg-white border border-stone-200 flex items-center justify-center shrink-0 text-nobel-accent font-serif font-bold text-xl shadow-sm">0{i+1}</div>
                                  <div>
                                      <h4 className="font-bold text-xl mb-2 text-nobel-dark">{item.title}</h4>
                                      <p className="text-stone-600 text-base leading-relaxed break-keep">{item.desc}</p>
                                  </div>
                                </li>
                              ))}
                          </ul>
                      </div>
                  </div>

                  <div className="bg-white rounded-[3rem] p-10 md:p-16 shadow-xl border border-stone-100 flex flex-col lg:flex-row gap-16 items-center relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-64 h-64 bg-stone-50 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                      
                      <div className="flex-1 relative z-10">
                          <h3 className="font-serif text-4xl mb-6 text-nobel-dark">헬리오스타 스마트 링</h3>
                          <div className="inline-block px-4 py-1.5 bg-[#F9F5F2] text-[#D4A373] text-xs font-bold tracking-widest uppercase rounded-full mb-8">24H Continuous Monitoring</div>
                          <p className="text-stone-600 mb-10 leading-relaxed text-lg font-light">
                              외출 시에도 끊김 없는 케어를 제공합니다. 비침습 혈당 체크, 체온, 수면, 심전도 등을 실시간으로 측정하여 헬리오스타 본체와 데이터를 동기화합니다.
                          </p>
                          <div className="grid grid-cols-2 gap-6">
                              <div className="p-6 bg-[#F9F5F2] rounded-2xl">
                                  <div className="font-bold text-nobel-dark mb-2">데이터 연속성</div>
                                  <div className="text-xs text-stone-500 leading-relaxed">자체 메모리 탑재로 연결 끊겨도 데이터 보존</div>
                              </div>
                              <div className="p-6 bg-[#F9F5F2] rounded-2xl">
                                  <div className="font-bold text-nobel-dark mb-2">크로스 셀링</div>
                                  <div className="text-xs text-stone-500 leading-relaxed">본체 사용자 30% 이상 추가 구매 예상</div>
                              </div>
                          </div>
                      </div>
                      <div className="flex-1 w-full">
                          <ImageUploader label="스마트 링" aspectClass="h-80 w-full" />
                      </div>
                  </div>
              </div>
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <section id="platform" className="py-32 bg-white border-t border-stone-100">
              <div className="container mx-auto px-6">
                  <div className="text-center mb-20">
                       <div className="inline-block mb-3 text-xs font-bold tracking-widest text-[#D4A373] uppercase border-b border-[#D4A373] pb-1">AI Platform Software</div>
                       <h2 className="font-serif text-5xl md:text-6xl mb-6 text-nobel-dark">개인화된 헬스 인사이트</h2>
                       <p className="text-stone-500 max-w-2xl mx-auto text-lg font-light">
                           수집된 생체 데이터는 헬리오스 AI 플랫폼을 통해 분석되어, <br className="hidden md:block"/> 실시간 건강 리포트와 맞춤형 치료 프로토콜로 제공됩니다.
                       </p>
                  </div>
                  
                  <HeliosDashboardMockup />
              </div>
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <section id="lounge" className="py-32 bg-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#F4E4DC] rounded-full mix-blend-multiply filter blur-[100px] opacity-40 translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#D4A373] rounded-full mix-blend-multiply filter blur-[100px] opacity-20 -translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

              <div className="container mx-auto px-6 relative z-10">
                  <div className="text-center mb-20">
                      <div className="inline-flex items-center gap-2 mb-4 px-5 py-2 rounded-full bg-white border border-[#E6B8A2] shadow-sm">
                          <Star size={14} className="text-nobel-accent" fill="currentColor" />
                          <span className="text-xs font-bold tracking-widest text-nobel-dark uppercase">Premium Wellness Experience</span>
                      </div>
                      <h2 className="font-serif text-5xl md:text-6xl mb-6 text-nobel-dark">헬리오스타 웰니스 라운지</h2>
                      <p className="text-stone-500 max-w-2xl mx-auto leading-relaxed text-lg font-light">
                          도심 속의 힐링 오아시스, 헬리오스타 라운지에서<br className="hidden md:block"/>
                          차원이 다른 휴식과 AI 헬스케어 솔루션을 경험하세요.
                      </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mb-24">
                      <div className="flex flex-col gap-6 group">
                          <ImageUploader label="프리미엄 로비" aspectClass="aspect-[3/4]" />
                          <div className="px-2">
                              <div className="flex items-center gap-2 mb-2 text-[#E6B8A2]">
                                  <Leaf size={16} />
                                  <span className="text-xs font-bold uppercase tracking-widest">Welcome</span>
                              </div>
                              <h4 className="font-bold text-2xl text-nobel-dark mb-3">부산 1호 점 (운영 중)</h4>
                              <p className="text-stone-500 text-sm leading-relaxed break-keep">
                                  화이트 톤의 모던한 인테리어와 헬리오스타 AI 로봇이 어우러진 웰컴 공간입니다.
                              </p>
                          </div>
                      </div>

                      <div className="flex flex-col gap-6 group md:pt-16">
                           <ImageUploader label="프라이빗 케어" aspectClass="aspect-[3/4]" />
                          <div className="px-2">
                              <div className="flex items-center gap-2 mb-2 text-[#E6B8A2]">
                                  <Wind size={16} />
                                  <span className="text-xs font-bold uppercase tracking-widest">Therapy</span>
                              </div>
                              <h4 className="font-bold text-2xl text-nobel-dark mb-3">수원점 (오픈 예정)</h4>
                              <p className="text-stone-500 text-sm leading-relaxed break-keep">
                                  편백나무와 곡선형 디자인으로 완성된 프라이빗 룸에서 온전한 쉼을 경험하세요.
                              </p>
                          </div>
                      </div>

                      <div className="flex flex-col gap-6 group">
                           <ImageUploader label="네이처 풋스파" aspectClass="aspect-[3/4]" />
                          <div className="px-2">
                              <div className="flex items-center gap-2 mb-2 text-[#E6B8A2]">
                                  <Droplets size={16} />
                                  <span className="text-xs font-bold uppercase tracking-widest">Healing</span>
                              </div>
                              <h4 className="font-bold text-2xl text-nobel-dark mb-3">서울 강동점 (공사 중)</h4>
                              <p className="text-stone-500 text-sm leading-relaxed break-keep">
                                  물 소리와 자연 식물이 어우러진 공간에서 즐기는 족욕 테라피로 하루의 피로를 씻어냅니다.
                              </p>
                          </div>
                      </div>
                  </div>

                  <div className="bg-[#FDFBF9] rounded-3xl p-10 md:p-16 border border-stone-100 shadow-xl flex flex-col xl:flex-row items-center justify-between gap-12">
                      <div className="flex-1 text-center xl:text-left">
                          <h3 className="font-serif text-3xl mb-4 text-nobel-dark">수익성과 가치의 선순환</h3>
                          <p className="text-stone-500 text-base leading-relaxed max-w-xl mx-auto xl:mx-0">
                              라운지는 단순한 체험 공간이 아닙니다. 제품 판매로 이어지는 핵심 마케팅 채널이자, 
                              매월 안정적인 현금 흐름을 창출하는 수익 모델입니다.
                          </p>
                      </div>
                      
                      <div className="flex flex-wrap justify-center gap-8 md:gap-16 text-center">
                          <div className="relative group cursor-default">
                               <div className="text-5xl font-serif font-bold text-nobel-dark mb-2 group-hover:text-nobel-accent transition-colors">38<span className="text-2xl align-top">%</span></div>
                               <div className="text-xs text-stone-400 uppercase tracking-widest font-bold">구매 전환율</div>
                          </div>
                          <div className="w-px bg-stone-200 h-16 self-center hidden sm:block"></div>
                          <div className="relative group cursor-default">
                               <div className="text-5xl font-serif font-bold text-nobel-dark mb-2 group-hover:text-nobel-accent transition-colors">65<span className="text-2xl align-top">%</span></div>
                               <div className="text-xs text-stone-400 uppercase tracking-widest font-bold">재방문율</div>
                          </div>
                          <div className="w-px bg-stone-200 h-16 self-center hidden sm:block"></div>
                          <div className="relative group cursor-default">
                               <div className="text-5xl font-serif font-bold text-nobel-dark mb-2 group-hover:text-nobel-accent transition-colors">100<span className="text-2xl align-top">호</span></div>
                               <div className="text-xs text-stone-400 uppercase tracking-widest font-bold">2027 목표 지점</div>
                          </div>
                      </div>
                  </div>
                  <CustomerSuccessStories />
              </div>
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <section id="financials" className="py-32 bg-[#FFFBF9] border-t border-stone-200">
              <div className="container mx-auto px-6">
                  <div className="text-center mb-20">
                      <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-400 uppercase">Financial Highlights</div>
                      <h2 className="font-serif text-5xl md:text-6xl mb-6 text-nobel-dark">재무 안정성 및 폭발적 성장</h2>
                      <p className="text-stone-500 max-w-2xl mx-auto text-lg font-light">창업 초기부터 흑자를 달성하며, 2025년 실제 매출 데이터를 통해 J-Curve 성장을 입증하고 있습니다.</p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">
                      <div className="space-y-8">
                           <div className="bg-white p-10 rounded-3xl shadow-sm border border-stone-100 hover:shadow-lg transition-all duration-300">
                               <div className="flex items-center justify-between mb-6">
                                  <h3 className="font-serif text-3xl text-nobel-dark">2024년 <span className="text-lg text-stone-400 ml-2 font-sans font-normal">(창업 1기)</span></h3>
                                  <span className="px-4 py-1.5 bg-stone-100 text-stone-600 text-xs font-bold rounded-full uppercase tracking-wider">확정 실적</span>
                               </div>
                               <p className="text-stone-500 text-sm mb-8 leading-relaxed">설립 6개월 만에 흑자 전환 및 안정적 재무 구조 확립 (부채비율 8.9%)</p>
                               <div className="grid grid-cols-2 gap-8">
                                  <div>
                                      <div className="text-xs text-stone-400 uppercase font-bold tracking-widest mb-2">매출액</div>
                                      <div className="text-2xl font-bold text-nobel-dark font-serif">2.27억 원</div>
                                  </div>
                                  <div>
                                      <div className="text-xs text-stone-400 uppercase font-bold tracking-widest mb-2">영업이익</div>
                                      <div className="text-2xl font-bold text-nobel-accent font-serif">1,400만 원 <span className="text-xs text-stone-400 font-sans font-normal ml-1">(흑자)</span></div>
                                  </div>
                                  <div className="col-span-2 pt-6 border-t border-stone-100">
                                      <div className="flex items-center justify-between mb-2">
                                          <span className="text-sm text-stone-500 font-medium">자산 총계</span>
                                          <span className="text-sm font-bold text-nobel-dark font-serif">10.9억 원</span>
                                      </div>
                                       <div className="flex items-center justify-between">
                                          <span className="text-sm text-stone-500 font-medium">자본 총계</span>
                                          <span className="text-sm font-bold text-nobel-dark font-serif">10.0억 원</span>
                                      </div>
                                  </div>
                               </div>
                           </div>

                           <div className="bg-gradient-to-br from-white to-[#FFFBF9] p-10 rounded-3xl shadow-xl border border-nobel-gold/30 relative overflow-hidden hover:scale-[1.02] transition-transform duration-300">
                               <div className="absolute top-0 right-0 bg-nobel-gold text-white text-xs font-bold px-6 py-2 rounded-bl-2xl uppercase tracking-wider shadow-sm">Hyper Growth</div>
                               <div className="flex items-center justify-between mb-6">
                                  <h3 className="font-serif text-3xl text-nobel-dark">2025년 <span className="text-lg text-stone-400 ml-2 font-sans font-normal">(현재)</span></h3>
                                  <span className="px-4 py-1.5 bg-nobel-dark text-white text-xs font-bold rounded-full uppercase tracking-wider">8월 누계 실적</span>
                               </div>
                               <p className="text-stone-600 text-sm mb-8 leading-relaxed">본격적인 시장 진입과 함께 전년 대비 12배 이상 폭발적인 매출 성장 실현</p>
                               
                               <div className="mb-4">
                                  <div className="text-xs text-stone-400 uppercase font-bold tracking-widest mb-2">누적 매출액 (1~8월)</div>
                                  <div className="text-5xl font-bold text-nobel-dark font-serif mb-3">28.6억 원</div>
                                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-lg">
                                      <TrendingUp size={14} /> 전년 대비 1,200% 성장
                                  </div>
                               </div>
                           </div>
                      </div>

                      <div className="h-full flex flex-col justify-center">
                           <RevenueGrowthDashboard />
                           <p className="text-center text-xs text-stone-400 mt-4 leading-relaxed">
                               * 2024년은 7월~12월(6개월), 2025년은 1월~8월(8개월) 기준 실제 매출처별 원장 합계입니다.<br/>
                               * 감사 전 데이터로 최종 수치는 변동될 수 있습니다.
                           </p>
                      </div>
                  </div>
              </div>
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <section id="technology" className="py-32 bg-nobel-dark text-stone-100 overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                  <div className="w-[800px] h-[800px] rounded-full bg-stone-600 blur-[150px] absolute top-[-200px] left-[-200px]"></div>
                  <div className="w-[600px] h-[600px] rounded-full bg-[#E6B8A2] blur-[150px] absolute bottom-[-200px] right-[-200px]"></div>
              </div>

              <div className="container mx-auto px-6 relative z-10">
                  <div className="text-center mb-20">
                       <h2 className="font-serif text-4xl md:text-6xl mb-6 text-white">Network Value Growth</h2>
                       <p className="text-stone-400 max-w-2xl mx-auto text-lg font-light">10만 대의 기기가 연결되어 거대한 의료 AI 네트워크를 형성하며, 데이터 가치는 기하급수적으로 증가합니다.</p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-1 gap-20 items-center mb-32">
                       <div className="w-full">
                          <NetworkValueInfographic />
                       </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                       <div>
                          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-stone-800 text-nobel-gold text-xs font-bold tracking-widest uppercase rounded-full mb-8 border border-stone-700">
                              <ShieldCheck size={14}/> 개인정보 보호 & AI 진단
                          </div>
                          <h3 className="font-serif text-4xl mb-6 text-white">온디바이스 NPU & 연합학습</h3>
                          <p className="text-lg text-stone-400 mb-8 leading-relaxed break-keep font-light">
                              민감한 의료 데이터는 기기 외부로 유출되지 않습니다. <strong>NPU(신경망 처리 장치)</strong>가 기기 내에서 데이터를 분석하고, 학습된 결과값(가중치)만 암호화되어 공유됩니다.
                          </p>
                          <ul className="space-y-4 text-stone-400 text-lg">
                              <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-nobel-gold rounded-full"></div> 6건의 핵심 기술 특허 보유</li>
                              <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-nobel-gold rounded-full"></div> 동형 암호화 기술 적용</li>
                              <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-nobel-gold rounded-full"></div> 비잔틴 장애 허용(BFT) 보안 수준</li>
                          </ul>
                       </div>
                       <div>
                          <FederatedLearningDiagram />
                       </div>
                  </div>
              </div>
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <section id="science" className="py-32 bg-stone-50 border-b border-stone-200">
             <div className="container mx-auto px-6">
               <div className="text-center mb-16">
                   <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-400 uppercase">Scientific Foundation</div>
                   <h2 className="font-serif text-4xl md:text-5xl mb-4 text-nobel-dark">의학적 근거와 작용 원리</h2>
                   <p className="text-stone-500 max-w-2xl mx-auto text-lg font-light">헬리오스타는 단순한 빛이 아닌, 세포의 에너지를 깨우는 정밀 과학입니다.</p>
               </div>
               <NearInfraredScienceInfographic />
             </div>
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <section id="investment" className="py-32 bg-white">
               <div className="container mx-auto px-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                      <div>
                           <div className="inline-block mb-4 text-xs font-bold tracking-widest text-stone-400 uppercase border-b border-stone-200 pb-1">Investment Vision</div>
                           <h3 className="font-serif text-5xl mb-8 text-nobel-dark leading-tight">기업가치 목표<br/>1.8조원 <span className="text-2xl text-stone-400 align-top font-sans">(2030)</span></h3>
                           <p className="text-stone-600 mb-8 leading-relaxed text-lg font-light break-keep">
                              Flatiron Health(2.5조원 매각), Guardant Health(8조원 시총) 등 글로벌 헬스케어 데이터 기업들의 성공 방정식을 따릅니다. 헬리오스는 하드웨어 매출에 데이터 플랫폼 밸류에이션을 더해 2030년 유니콘 기업으로 도약합니다.
                           </p>
                           <div className="bg-[#F9F5F2] p-8 rounded-2xl border border-stone-100 mb-8 hover:border-nobel-accent/30 transition-colors">
                              <h4 className="font-bold text-xl mb-3 text-nobel-dark flex items-center gap-2"><Globe size={20} className="text-nobel-accent"/> CES 2026 참가 전략</h4>
                              <p className="text-sm text-stone-500 leading-relaxed">
                                  2026년 1월 라스베가스 CES 참가를 통해 글로벌 론칭. 디지털 헬스 서밋에서 해외 의료기관 및 유통망 파트너십 체결 목표.
                              </p>
                           </div>
                      </div>
                      <div>
                          <ValuationGrowthDiagram />
                      </div>
                  </div>
               </div>
          </section>
        </ScrollReveal>

        <footer className="bg-nobel-dark text-stone-400 py-24 pb-32">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-16">
                    <div>
                        <div className="text-white font-serif font-bold text-4xl mb-6">HELIOS</div>
                        <p className="max-w-sm mb-8 text-lg font-light leading-relaxed">AI와 의료기술의 융합을 통해 인류의 건강 수명을 연장하고, 데이터 주권을 돌려주는 혁신 기업입니다.</p>
                        <div className="flex gap-4">
                            <span className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center cursor-pointer hover:bg-white hover:text-nobel-dark transition-all duration-300 font-serif font-bold">B</span>
                            <span className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center cursor-pointer hover:bg-white hover:text-nobel-dark transition-all duration-300 font-serif font-bold">In</span>
                            <span className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center cursor-pointer hover:bg-white hover:text-nobel-dark transition-all duration-300 font-serif font-bold">Y</span>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-12">
                        <div>
                            <h4 className="text-white font-bold mb-6 tracking-widest uppercase text-sm">Company</h4>
                            <ul className="space-y-4 text-sm text-stone-400">
                                <li className="hover:text-white cursor-pointer transition-colors">About Us</li>
                                <li className="hover:text-white cursor-pointer transition-colors">History</li>
                                <li className="hover:text-white cursor-pointer transition-colors">Careers</li>
                                <li className="hover:text-white cursor-pointer transition-colors">Press</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-6 tracking-widest uppercase text-sm">Contact</h4>
                            <ul className="space-y-4 text-sm text-stone-400">
                                <li className="hover:text-white cursor-pointer transition-colors">Partnership</li>
                                <li className="hover:text-white cursor-pointer transition-colors">Investor Relations</li>
                                <li className="text-white font-mono">070-8633-1068</li>
                                <li className="text-white font-mono">contact@helios.inc</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="border-t border-stone-800 pt-10 flex flex-col md:flex-row justify-between items-center text-xs text-stone-600">
                    <p>&copy; 2025 Helios Co., Ltd. All rights reserved.</p>
                    <p className="mt-2 md:mt-0">본 사이트의 내용은 IR 목적으로 작성되었으며 실제 제품 사양은 변경될 수 있습니다.</p>
                </div>
            </div>
        </footer>

        <LiveTicker />
    </div>
  );
};

export default App;
