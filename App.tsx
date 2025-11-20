
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect, useRef } from 'react';
import { HeroScene, QuantumComputerScene } from './components/QuantumScene';
import { DePINNetworkDiagram, FederatedLearningDiagram, ValuationGrowthDiagram, FinancialGrowthChart } from './components/Diagrams';
import { Menu, X, Activity, ShieldCheck, Globe, TrendingUp, Smartphone, Zap, MapPin, Users, Wallet, Leaf, Droplets, Wind, Star, Upload, Image as ImageIcon, RefreshCcw } from 'lucide-react';

// --- Image Uploader Component ---
const ImageUploader: React.FC<{ label: string; aspectClass?: string }> = ({ label, aspectClass = "h-96" }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={`relative ${aspectClass} rounded-3xl overflow-hidden shadow-lg mb-6 border border-stone-200 bg-stone-100 group transition-all duration-300 hover:shadow-xl`}>
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        className="hidden" 
      />

      {preview ? (
        <>
          <img src={preview} alt={label} className="w-full h-full object-cover" />
          {/* Overlay for editing */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer" onClick={triggerUpload}>
            <div className="bg-white/20 backdrop-blur-md border border-white/50 text-white px-6 py-3 rounded-full flex items-center gap-2 font-bold hover:bg-white/30 transition-colors">
              <RefreshCcw size={18} />
              사진 변경
            </div>
          </div>
          {/* Label Badge */}
          <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-sm z-10">
             <span className="text-xs font-bold uppercase tracking-widest text-nobel-dark">{label}</span>
          </div>
        </>
      ) : (
        <div 
          onClick={triggerUpload}
          className="w-full h-full flex flex-col items-center justify-center cursor-pointer hover:bg-stone-200 transition-colors text-stone-400 hover:text-stone-500"
        >
          <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-4 shadow-sm">
            <Upload size={24} className="text-nobel-accent" />
          </div>
          <span className="font-serif text-lg font-medium text-nobel-dark">{label} 사진 업로드</span>
          <span className="text-xs mt-2 uppercase tracking-wider">Click to Upload</span>
        </div>
      )}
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
    <div className="min-h-screen bg-[#FFFBF9] text-nobel-dark selection:bg-nobel-gold selection:text-white font-sans">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#FFFBF9]/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 bg-nobel-dark rounded-sm flex items-center justify-center text-white font-serif font-bold text-xl shadow-sm pb-1">H</div>
            <span className={`font-serif font-bold text-lg tracking-wide transition-opacity ${scrolled ? 'opacity-100' : 'opacity-0 md:opacity-100'}`}>
              HELIOS <span className="font-normal text-stone-500 text-sm ml-1">AI HEALTHCARE</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-stone-600">
            <a href="#vision" onClick={scrollToSection('vision')} className="hover:text-nobel-accent transition-colors cursor-pointer uppercase">비전</a>
            <a href="#products" onClick={scrollToSection('products')} className="hover:text-nobel-accent transition-colors cursor-pointer uppercase">솔루션</a>
            <a href="#lounge" onClick={scrollToSection('lounge')} className="hover:text-nobel-accent transition-colors cursor-pointer uppercase">라운지 사업</a>
            <a href="#financials" onClick={scrollToSection('financials')} className="hover:text-nobel-accent transition-colors cursor-pointer uppercase font-bold text-nobel-dark">재무 성과</a>
            <a href="#investment" onClick={scrollToSection('investment')} className="hover:text-nobel-accent transition-colors cursor-pointer uppercase">투자 정보</a>
            <a 
              href="#"
              className="px-5 py-2 bg-nobel-dark text-white rounded-full hover:bg-stone-700 transition-colors shadow-sm cursor-pointer text-xs font-bold"
            >
              IR 자료 다운로드
            </a>
          </div>

          <button className="md:hidden text-nobel-dark p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#FFFBF9] flex flex-col items-center justify-center gap-8 text-xl font-serif animate-fade-in">
            <a href="#vision" onClick={scrollToSection('vision')} className="hover:text-nobel-accent transition-colors cursor-pointer uppercase">비전</a>
            <a href="#products" onClick={scrollToSection('products')} className="hover:text-nobel-accent transition-colors cursor-pointer uppercase">솔루션</a>
            <a href="#lounge" onClick={scrollToSection('lounge')} className="hover:text-nobel-accent transition-colors cursor-pointer uppercase">라운지 사업</a>
            <a href="#financials" onClick={scrollToSection('financials')} className="hover:text-nobel-accent transition-colors cursor-pointer uppercase">재무 성과</a>
            <a href="#investment" onClick={scrollToSection('investment')} className="hover:text-nobel-accent transition-colors cursor-pointer uppercase">투자 정보</a>
            <button onClick={() => setMenuOpen(false)} className="px-6 py-3 bg-nobel-dark text-white rounded-full shadow-lg cursor-pointer">
              닫기
            </button>
        </div>
      )}

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <HeroScene />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(255,251,249,0.85)_0%,rgba(255,251,249,0.6)_50%,rgba(255,251,249,0.4)_100%)]" />

        <div className="relative z-10 container mx-auto px-6 text-center mt-12">
          <div className="inline-block mb-6 px-4 py-1.5 border border-nobel-accent text-nobel-accent text-xs tracking-[0.2em] uppercase font-bold rounded-full backdrop-blur-sm bg-white/40">
            AI × Healthcare × DePIN
          </div>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-8xl font-medium leading-tight md:leading-[1.1] mb-6 text-nobel-dark drop-shadow-sm">
            세계 최초 분산형<br/>
            <span className="italic font-normal text-nobel-accent text-3xl md:text-5xl block mt-4">AI 헬스케어 네트워크, 헬리오스</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-stone-600 font-light leading-relaxed mb-10 break-keep">
            의료 등급의 근적외선 치료 기술과 NPU 기반 AI 진단을 결합하여, 
            10만 대 규모의 탈중앙화 데이터 네트워크를 구축합니다.
          </p>
          
          <div className="flex justify-center gap-4 mb-12">
             <a href="#vision" onClick={scrollToSection('vision')} className="px-8 py-3 bg-nobel-dark text-white rounded-full hover:bg-stone-700 transition-all shadow-lg cursor-pointer font-medium">
                기업 비전 보기
             </a>
             <a href="#financials" onClick={scrollToSection('financials')} className="px-8 py-3 bg-white text-nobel-dark border border-stone-200 rounded-full hover:border-nobel-accent transition-all shadow-sm cursor-pointer font-medium">
                2025 매출 실적
             </a>
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-3xl mx-auto border-t border-stone-200 pt-8">
             <div>
                <div className="text-2xl md:text-4xl font-serif text-nobel-dark mb-1">28.6억</div>
                <div className="text-xs text-stone-500 uppercase tracking-wider">2025 누적 매출 (8월)</div>
             </div>
             <div>
                <div className="text-2xl md:text-4xl font-serif text-nobel-dark mb-1">10만대</div>
                <div className="text-xs text-stone-500 uppercase tracking-wider">목표 네트워크 규모</div>
             </div>
             <div>
                <div className="text-2xl md:text-4xl font-serif text-nobel-dark mb-1">1.8조</div>
                <div className="text-xs text-stone-500 uppercase tracking-wider">목표 기업가치 (2030)</div>
             </div>
          </div>
        </div>
      </header>

      <main>
        {/* Vision & Problem */}
        <section id="vision" className="py-24 bg-white">
          <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-5">
              <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-400 uppercase">Problem & Solution</div>
              <h2 className="font-serif text-4xl mb-6 leading-tight text-nobel-dark">치료와 진단, 그리고 AI의<br/>완벽한 결합</h2>
              <div className="w-16 h-1 bg-nobel-accent mb-6"></div>
              <p className="text-lg text-stone-600 leading-relaxed mb-6 break-keep">
                기존 헬스케어 기기는 단순 보조 기능에 머물러 있으며, AI 데이터 센터는 막대한 비용과 비효율을 발생시킵니다.
              </p>
              <p className="text-lg text-stone-600 leading-relaxed break-keep">
                <strong>헬리오스(주)</strong>는 6개 특허 기반의 <strong>'헬리오스타'</strong>와 세계 최초의 <strong>분산형 NPU 네트워크</strong>를 통해, 실질적인 치료 효과를 제공하고 고부가가치 의료 데이터를 생성합니다.
              </p>
            </div>
            <div className="md:col-span-7">
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="p-6 bg-[#F9F5F2] rounded-xl border border-stone-100">
                        <Activity className="text-nobel-accent mb-4" size={32} />
                        <h3 className="font-serif text-xl mb-2">기능적 한계 극복</h3>
                        <p className="text-sm text-stone-500">단순 마사지나 온열이 아닌, 근적외선/산화질소(NO) 생성을 통한 실질적 치료 및 세포 재생.</p>
                    </div>
                    <div className="p-6 bg-[#F9F5F2] rounded-xl border border-stone-100">
                        <Zap className="text-nobel-accent mb-4" size={32} />
                        <h3 className="font-serif text-xl mb-2">비용 효율화</h3>
                        <p className="text-sm text-stone-500">중앙화된 클라우드 비용을 90% 절감하는 온디바이스 NPU AI 처리 기술.</p>
                    </div>
                    <div className="p-6 bg-[#F9F5F2] rounded-xl border border-stone-100">
                        <ShieldCheck className="text-nobel-accent mb-4" size={32} />
                        <h3 className="font-serif text-xl mb-2">데이터 주권</h3>
                        <p className="text-sm text-stone-500">사용자가 자신의 의료 데이터 소유권을 가지며, 제공 시 토큰 보상을 받는 DePIN 생태계.</p>
                    </div>
                    <div className="p-6 bg-[#F9F5F2] rounded-xl border border-stone-100">
                        <TrendingUp className="text-nobel-accent mb-4" size={32} />
                        <h3 className="font-serif text-xl mb-2">시장 선점</h3>
                        <p className="text-sm text-stone-500">연 20% 성장하는 디지털 헬스케어 시장에서 독보적인 기술적 해자(Moat) 구축.</p>
                    </div>
                 </div>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section id="products" className="py-24 bg-[#FDFBF9] border-t border-stone-100">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-400 uppercase">Our Solutions</div>
                    <h2 className="font-serif text-4xl md:text-5xl mb-4 text-nobel-dark">헬리오스타 & 스마트 링</h2>
                    <p className="text-stone-500 max-w-2xl mx-auto">치료, 진단, 그리고 24시간 케어를 위한 통합 솔루션</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
                    {/* Heliostar Robot Image Uploader */}
                    <div>
                        <ImageUploader label="헬리오스타 로봇" aspectClass="aspect-square" />
                    </div>
                    
                    <div>
                        <h3 className="font-serif text-3xl mb-6 text-nobel-dark">헬리오스타 AI 헬스케어 로봇</h3>
                        <ul className="space-y-6">
                            <li className="flex gap-4">
                                <div className="w-12 h-12 rounded-full bg-white border border-stone-200 flex items-center justify-center shrink-0 text-nobel-accent font-bold">01</div>
                                <div>
                                    <h4 className="font-bold text-lg mb-1">강력한 치료 (300W 근적외선)</h4>
                                    <p className="text-stone-600 text-sm leading-relaxed">피부 18cm 깊이까지 침투하여 혈관을 확장하고 세포 재생을 촉진합니다. 통증 완화 및 염증 제거에 탁월합니다.</p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <div className="w-12 h-12 rounded-full bg-white border border-stone-200 flex items-center justify-center shrink-0 text-nobel-accent font-bold">02</div>
                                <div>
                                    <h4 className="font-bold text-lg mb-1">AI 정밀 진단</h4>
                                    <p className="text-stone-600 text-sm leading-relaxed">음성 분석으로 심부전증을 감지하고(92.76% 정확도), 350개 항목의 혈액 분석, 실시간 ECG 모니터링을 수행합니다.</p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <div className="w-12 h-12 rounded-full bg-white border border-stone-200 flex items-center justify-center shrink-0 text-nobel-accent font-bold">03</div>
                                <div>
                                    <h4 className="font-bold text-lg mb-1">개인화된 AI 닥터</h4>
                                    <p className="text-stone-600 text-sm leading-relaxed">사용자의 건강 기록을 학습하여 챗GPT 기반으로 자연스럽게 대화하며 맞춤형 건강 가이드를 제공합니다.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-stone-100 flex flex-col md:flex-row gap-12 items-center">
                    <div className="flex-1">
                        <h3 className="font-serif text-3xl mb-4 text-nobel-dark">헬리오스타 스마트 링</h3>
                        <div className="inline-block px-3 py-1 bg-stone-100 text-stone-600 text-xs font-bold rounded-full mb-6">24시간 연속 모니터링</div>
                        <p className="text-stone-600 mb-8 leading-relaxed">
                            외출 시에도 끊김 없는 케어를 제공합니다. 비침습 혈당 체크, 체온, 수면, 심전도 등을 실시간으로 측정하여 헬리오스타 본체와 데이터를 동기화합니다.
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-[#F9F5F2] rounded-lg">
                                <div className="font-bold text-nobel-dark mb-1">데이터 연속성</div>
                                <div className="text-xs text-stone-500">자체 메모리 탑재로 연결 끊겨도 데이터 보존</div>
                            </div>
                            <div className="p-4 bg-[#F9F5F2] rounded-lg">
                                <div className="font-bold text-nobel-dark mb-1">크로스 셀링</div>
                                <div className="text-xs text-stone-500">본체 사용자 30% 이상 추가 구매 예상</div>
                            </div>
                        </div>
                    </div>
                    <div className="flex-1">
                        {/* Smart Ring Image Uploader */}
                        <ImageUploader label="스마트 링" aspectClass="h-64 w-full md:w-80 mx-auto" />
                    </div>
                </div>
            </div>
        </section>

        {/* Lounge Business & Performance (Updated: Healing Spa Concept with Uploader) */}
        <section id="lounge" className="py-24 bg-white relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#F4E4DC] rounded-full mix-blend-multiply filter blur-3xl opacity-30 translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#D4A373] rounded-full mix-blend-multiply filter blur-3xl opacity-10 -translate-x-1/2 translate-y-1/2"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 mb-3 px-4 py-1 rounded-full bg-[#F9F5F2] border border-[#E6B8A2]">
                        <Star size={12} className="text-nobel-accent" fill="currentColor" />
                        <span className="text-xs font-bold tracking-widest text-nobel-dark uppercase">Premium Wellness Experience</span>
                    </div>
                    <h2 className="font-serif text-4xl md:text-5xl mb-4 text-nobel-dark">헬리오스타 웰니스 라운지</h2>
                    <p className="text-stone-500 max-w-2xl mx-auto leading-relaxed">
                        도심 속의 힐링 오아시스, 헬리오스타 라운지에서<br/>
                        차원이 다른 휴식과 AI 헬스케어 솔루션을 경험하세요.
                    </p>
                </div>

                {/* Image Grid - Spa Concept with Uploaders */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {/* Card 1: Welcome / Device */}
                    <div>
                        <ImageUploader label="프리미엄 로비" />
                        <div className="px-2">
                            <div className="flex items-center gap-2 mb-1 text-[#E6B8A2]">
                                <Leaf size={14} />
                                <span className="text-xs font-bold uppercase tracking-widest">Welcome</span>
                            </div>
                            <h4 className="font-bold text-lg text-nobel-dark mb-1">부산 이로점 (운영 중)</h4>
                            <p className="text-sm text-stone-500 line-clamp-2">
                                화이트 톤의 모던한 인테리어와 헬리오스타 AI 로봇이 어우러진 웰컴 공간입니다.
                            </p>
                        </div>
                    </div>

                    {/* Card 2: Therapy Room */}
                    <div className="md:mt-12">
                         <ImageUploader label="프라이빗 케어" />
                        <div className="px-2">
                            <div className="flex items-center gap-2 mb-1 text-[#E6B8A2]">
                                <Wind size={14} />
                                <span className="text-xs font-bold uppercase tracking-widest">Therapy</span>
                            </div>
                            <h4 className="font-bold text-lg text-nobel-dark mb-1">수원점 (오픈 예정)</h4>
                            <p className="text-sm text-stone-500 line-clamp-2">
                                편백나무와 곡선형 디자인으로 완성된 프라이빗 룸에서 온전한 쉼을 경험하세요.
                            </p>
                        </div>
                    </div>

                    {/* Card 3: Foot Bath */}
                    <div>
                         <ImageUploader label="네이처 풋스파" />
                        <div className="px-2">
                            <div className="flex items-center gap-2 mb-1 text-[#E6B8A2]">
                                <Droplets size={14} />
                                <span className="text-xs font-bold uppercase tracking-widest">Healing</span>
                            </div>
                            <h4 className="font-bold text-lg text-nobel-dark mb-1">서울 강동점 (공사 중)</h4>
                            <p className="text-sm text-stone-500 line-clamp-2">
                                물 소리와 자연 식물이 어우러진 공간에서 즐기는 족욕 테라피로 하루의 피로를 씻어냅니다.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Business Metrics */}
                <div className="bg-[#FDFBF9] rounded-2xl p-8 md:p-12 border border-stone-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-10">
                    <div className="flex-1">
                        <h3 className="font-serif text-2xl mb-3 text-nobel-dark">수익성과 가치의 선순환</h3>
                        <p className="text-stone-500 text-sm leading-relaxed">
                            라운지는 단순한 체험 공간이 아닙니다. 제품 판매로 이어지는 핵심 마케팅 채널이자, 
                            매월 안정적인 현금 흐름을 창출하는 수익 모델입니다.
                        </p>
                    </div>
                    
                    <div className="flex gap-8 md:gap-16 text-center">
                        <div className="relative">
                             <div className="text-4xl font-serif font-bold text-nobel-dark mb-1">38<span className="text-lg text-nobel-accent">%</span></div>
                             <div className="text-xs text-stone-400 uppercase tracking-wider font-medium">구매 전환율</div>
                        </div>
                        <div className="w-px bg-stone-200 h-12 self-center"></div>
                        <div>
                             <div className="text-4xl font-serif font-bold text-nobel-dark mb-1">65<span className="text-lg text-nobel-accent">%</span></div>
                             <div className="text-xs text-stone-400 uppercase tracking-wider font-medium">재방문율</div>
                        </div>
                        <div className="w-px bg-stone-200 h-12 self-center hidden sm:block"></div>
                        <div className="hidden sm:block">
                             <div className="text-4xl font-serif font-bold text-nobel-dark mb-1">100<span className="text-lg text-nobel-accent">호</span></div>
                             <div className="text-xs text-stone-400 uppercase tracking-wider font-medium">2027 목표 지점</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>


        {/* Financial Performance (Updated) */}
        <section id="financials" className="py-24 bg-[#FFFBF9] border-t border-stone-200">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-400 uppercase">Financial Highlights</div>
                    <h2 className="font-serif text-4xl md:text-5xl mb-4 text-nobel-dark">재무 안정성 및 폭발적 성장</h2>
                    <p className="text-stone-500 max-w-2xl mx-auto">창업 초기부터 흑자를 달성하며, 2025년 실제 매출 데이터를 통해 J-Curve 성장을 입증하고 있습니다.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">
                    <div className="space-y-8">
                         {/* 2024 Card */}
                         <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200 hover:shadow-md transition-shadow">
                             <div className="flex items-center justify-between mb-4">
                                <h3 className="font-serif text-2xl text-nobel-dark">2024년 (창업 1기)</h3>
                                <span className="px-3 py-1 bg-stone-100 text-stone-600 text-xs font-bold rounded-full">확정 실적</span>
                             </div>
                             <p className="text-stone-500 text-sm mb-6">설립 6개월 만에 흑자 전환 및 안정적 재무 구조 확립 (부채비율 8.9%)</p>
                             <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <div className="text-sm text-stone-400 uppercase font-bold mb-1">매출액</div>
                                    <div className="text-xl font-bold text-nobel-dark">2.27억 원</div>
                                </div>
                                <div>
                                    <div className="text-sm text-stone-400 uppercase font-bold mb-1">영업이익</div>
                                    <div className="text-xl font-bold text-nobel-accent">1,400만 원 <span className="text-xs text-stone-400 font-normal">(흑자)</span></div>
                                </div>
                                <div className="col-span-2 pt-4 border-t border-stone-100">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-stone-500">자산 총계</span>
                                        <span className="text-sm font-bold text-nobel-dark">10.9억 원</span>
                                    </div>
                                     <div className="flex items-center justify-between mt-2">
                                        <span className="text-sm text-stone-500">자본 총계</span>
                                        <span className="text-sm font-bold text-nobel-dark">10.0억 원</span>
                                    </div>
                                </div>
                             </div>
                         </div>

                         {/* 2025 Card */}
                         <div className="bg-white p-8 rounded-2xl shadow-lg border border-nobel-gold/30 relative overflow-hidden hover:shadow-xl transition-shadow">
                             <div className="absolute top-0 right-0 bg-nobel-gold text-white text-xs font-bold px-4 py-1 rounded-bl-lg">급성장 중</div>
                             <div className="flex items-center justify-between mb-4">
                                <h3 className="font-serif text-2xl text-nobel-dark">2025년 (현재)</h3>
                                <span className="px-3 py-1 bg-nobel-dark text-white text-xs font-bold rounded-full">8월 누계 실적</span>
                             </div>
                             <p className="text-stone-500 text-sm mb-6">본격적인 시장 진입과 함께 전년 대비 12배 이상 폭발적인 매출 성장 실현</p>
                             
                             <div className="mb-6">
                                <div className="text-sm text-stone-400 uppercase font-bold mb-1">누적 매출액 (1~8월)</div>
                                <div className="text-4xl font-bold text-nobel-dark">28.6억 원</div>
                                <div className="text-sm text-nobel-accent font-bold mt-2 flex items-center gap-1">
                                    <TrendingUp size={16} /> 전년 대비 1,200% 성장
                                </div>
                             </div>
                         </div>
                    </div>

                    {/* Growth Chart */}
                    <div className="h-full flex flex-col justify-center bg-white rounded-2xl border border-stone-200 p-8 shadow-sm">
                         <FinancialGrowthChart />
                         <p className="text-center text-xs text-stone-400 mt-6">
                             * 2024년은 7월~12월(6개월), 2025년은 1월~8월(8개월) 기준 실제 매출처별 원장 합계입니다.
                         </p>
                    </div>
                </div>
            </div>
        </section>

        {/* Technology: DePIN & NPU */}
        <section id="technology" className="py-24 bg-nobel-dark text-stone-100 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="w-96 h-96 rounded-full bg-stone-600 blur-[100px] absolute top-[-100px] left-[-100px]"></div>
                <div className="w-96 h-96 rounded-full bg-[#E6B8A2] blur-[100px] absolute bottom-[-100px] right-[-100px]"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                     <h2 className="font-serif text-4xl md:text-5xl mb-6 text-white">DePIN × NPU 핵심 기술</h2>
                     <p className="text-stone-400 max-w-2xl mx-auto">10만 대의 기기가 연결되어 거대한 의료 AI 네트워크를 형성합니다.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                     <div className="order-2 lg:order-1">
                        <DePINNetworkDiagram />
                     </div>
                     <div className="order-1 lg:order-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-800 text-nobel-gold text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-stone-700">
                            <Globe size={14}/> 10만 노드 네트워크
                        </div>
                        <h3 className="font-serif text-3xl mb-6 text-white">데이터 가치의 기하급수적 증가</h3>
                        <p className="text-lg text-stone-400 mb-6 leading-relaxed break-keep">
                           각 헬리오스타 기기는 단순한 치료기가 아닌 하나의 <strong>AI 노드</strong>입니다. 10만 대가 연결되면 네트워크 효과로 인해 데이터의 가치는 기하급수적으로 상승합니다.
                        </p>
                        <p className="text-lg text-stone-400 leading-relaxed break-keep">
                            의료 데이터의 가치는 향후 5년간 10배 이상 성장할 전망이며, 특히 AI와 결합된 실시간 생체 데이터는 제약·보험·헬스케어 전반에서 가장 높은 프리미엄을 확보합니다.
                        </p>
                     </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                     <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-800 text-nobel-gold text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-stone-700">
                            <ShieldCheck size={14}/> 개인정보 보호 & AI 진단
                        </div>
                        <h3 className="font-serif text-3xl mb-6 text-white">온디바이스 NPU & 연합학습</h3>
                        <p className="text-lg text-stone-400 mb-6 leading-relaxed break-keep">
                            민감한 의료 데이터는 기기 외부로 유출되지 않습니다. <strong>NPU(신경망 처리 장치)</strong>가 기기 내에서 데이터를 분석하고, 학습된 결과값(가중치)만 암호화되어 공유됩니다.
                        </p>
                        <ul className="space-y-2 text-stone-400">
                            <li>✓ 6건의 핵심 기술 특허 보유</li>
                            <li>✓ 동형 암호화 기술 적용</li>
                            <li>✓ 비잔틴 장애 허용(BFT) 보안 수준</li>
                        </ul>
                     </div>
                     <div>
                        <FederatedLearningDiagram />
                     </div>
                </div>
            </div>
        </section>

        {/* Investment & Valuation */}
        <section id="investment" className="py-24 bg-white">
             <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                         <h3 className="font-serif text-3xl mb-6 text-nobel-dark">기업가치 목표: 1.8조원</h3>
                         <p className="text-stone-600 mb-6 leading-relaxed">
                            Flatiron Health(2.5조원 매각), Guardant Health(8조원 시총) 등 글로벌 헬스케어 데이터 기업들의 성공 방정식을 따릅니다. 헬리오스는 하드웨어 매출에 데이터 플랫폼 밸류에이션을 더해 2030년 유니콘 기업으로 도약합니다.
                         </p>
                         <div className="bg-[#F9F5F2] p-6 rounded-xl border border-stone-100 mb-6">
                            <h4 className="font-bold mb-2 text-nobel-dark">CES 2026 참가 전략</h4>
                            <p className="text-sm text-stone-500">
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

        {/* Contact / Footer */}
        <footer className="bg-nobel-dark text-stone-400 py-16">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
                    <div>
                        <div className="text-white font-serif font-bold text-3xl mb-4">HELIOS</div>
                        <p className="max-w-sm mb-6">AI와 의료기술의 융합을 통해 인류의 건강 수명을 연장하고, 데이터 주권을 돌려주는 혁신 기업입니다.</p>
                        <div className="flex gap-4">
                            <span className="w-8 h-8 rounded-full bg-stone-700 flex items-center justify-center cursor-pointer hover:bg-stone-600 transition-colors">B</span>
                            <span className="w-8 h-8 rounded-full bg-stone-700 flex items-center justify-center cursor-pointer hover:bg-stone-600 transition-colors">in</span>
                            <span className="w-8 h-8 rounded-full bg-stone-700 flex items-center justify-center cursor-pointer hover:bg-stone-600 transition-colors">Y</span>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h4 className="text-white font-bold mb-4">Company</h4>
                            <ul className="space-y-2 text-sm">
                                <li>About Us</li>
                                <li>History</li>
                                <li>Careers</li>
                                <li>Press</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-4">Contact</h4>
                            <ul className="space-y-2 text-sm">
                                <li>Partnership</li>
                                <li>Investor Relations</li>
                                <li>070-8633-1068</li>
                                <li>contact@helios.inc</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="border-t border-stone-700 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
                    <p>&copy; 2025 Helios Co., Ltd. All rights reserved.</p>
                    <p>본 사이트의 내용은 IR 목적으로 작성되었으며 실제 제품 사양은 변경될 수 있습니다.</p>
                </div>
            </div>
        </footer>
    </div>
  );
};

export default App;
