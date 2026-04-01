/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, X, Phone, Mail, Youtube, ExternalLink, ChevronRight, CheckCircle2, Users, Target, BarChart3 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

// --- Components ---

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 md:px-12 py-5 flex justify-between items-center ${isScrolled ? 'bg-bg/90 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'}`}>
      <div className="flex items-center gap-2 text-2xl font-black tracking-tighter text-text-main">
        <div className="w-8 h-8 bg-accent-blue rounded-lg flex items-center justify-center">
          <Target className="text-black" size={20} />
        </div>
        <span>QUANTUM <span className="text-accent-blue">STUDIO</span></span>
      </div>
      <nav className="hidden md:flex gap-12">
        {['WORKS', 'WHY US', 'ABOUT', 'CONTACT'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase().replace(' ', '')}`}
            className="text-sm font-bold text-text-main/70 hover:text-text-main transition-colors tracking-widest"
          >
            {item}
          </a>
        ))}
      </nav>
      <button 
        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
        className="hidden md:block text-xs font-bold tracking-widest border border-white/20 px-6 py-2 rounded-full hover:bg-white hover:text-black transition-all"
      >
        PROJECT INQUIRY
      </button>
    </header>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden">
      {/* Background with subtle image and gradient */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=1920" 
          alt="Video Production Studio" 
          className="w-full h-full object-cover opacity-20 grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bg/60 via-bg/90 to-bg" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,229,255,0.1)_0%,transparent_50%)]" />
      </div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="z-10"
      >
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-accent-blue font-bold tracking-[0.3em] text-sm mb-6 block"
        >
          DIGITAL CONTENT PRODUCTION
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-5xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tighter"
        >
          데이터로 기획하고<br />
          <span className="text-gradient">감각으로 완성합니다.</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="text-lg md:text-xl text-text-sub max-w-2xl mx-auto leading-relaxed mb-12 font-light"
        >
          변화는 발빠르게, 철학은 뚜렷하게.<br />
          성공적인 콘텐츠는 만들어본 사람이 만듭니다.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col md:flex-row gap-4 justify-center"
        >
          <button 
            onClick={() => document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-4 bg-white text-black font-bold rounded-full hover:bg-accent-blue transition-colors"
          >
            VIEW WORKS
          </button>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-4 border border-white/20 text-white font-bold rounded-full hover:bg-white/10 transition-colors"
          >
            GET IN TOUCH
          </button>
        </motion.div>
      </motion.div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/20"
      >
        <div className="w-px h-12 bg-gradient-to-b from-white/20 to-transparent mx-auto" />
      </motion.div>
    </section>
  );
};

const WhyUs = () => {
  const pillars = [
    {
      icon: <Target className="text-accent-blue" />,
      title: "정교한 타겟팅",
      desc: "타겟을 세분화하고 DB를 분석해 화제성 있고 완성도 높은 콘텐츠를 제작합니다."
    },
    {
      icon: <Users className="text-accent-green" />,
      title: "전문가 그룹",
      desc: "많은 제작과 성공을 경험한 전문가로 구성되어 있습니다. 300편 이상의 상업 광고 제작 노하우."
    },
    {
      icon: <BarChart3 className="text-accent-blue" />,
      title: "데이터 기반 전략",
      desc: "이제는 콘텐츠도 전략이 필요합니다. 결과(KPI) 중심의 기획으로 성과를 증명합니다."
    },
    {
      icon: <CheckCircle2 className="text-accent-green" />,
      title: "압도적 결과",
      desc: "최고 조회수 120만회, 누적 댓글 1만개 이상. 숫자로 말하는 퀀텀의 저력."
    }
  ];

  return (
    <section id="whyus" className="py-32 px-6 bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-accent-blue font-bold tracking-widest text-xs uppercase mb-4 block">WHY US</span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">퀀텀은<br />네 가지를 가장 잘합니다.</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 bg-bg border border-white/5 rounded-2xl hover:border-accent-blue/30 transition-all group"
            >
              <div className="w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {pillar.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{pillar.title}</h3>
              <p className="text-text-sub text-sm leading-relaxed font-light">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Works = () => {
  const projects = [
    { title: "메디컬 유튜브 시리즈", category: "PLANNING / PRODUCTION", img: "https://images.unsplash.com/photo-1576091160550-217359f49f4a?auto=format&fit=crop&q=80&w=800" },
    { title: "브랜드 다큐멘터리", category: "BRAND FILM", img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800" },
    { title: "숏폼 바이럴 캠페인", category: "VIRAL / SHORTS", img: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800" },
    { title: "기업 홍보 영상", category: "PR VIDEO", img: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800" },
    { title: "모션 그래픽 광고", category: "MOTION GRAPHIC", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800" },
    { title: "글로벌 채널 운영", category: "MANAGEMENT", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" }
  ];

  return (
    <section id="works" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div>
          <span className="text-accent-blue font-bold tracking-widest text-xs uppercase mb-4 block">PORTFOLIO</span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">SELECTED WORKS</h2>
        </div>
        <p className="text-text-sub max-w-md text-right font-light">우리는 단순한 영상 제작을 넘어, 브랜드의 가치를 담은 이야기를 씁니다.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="group relative aspect-[4/3] bg-surface rounded-xl overflow-hidden cursor-pointer"
          >
            <div className="absolute inset-0">
              <img 
                src={project.img} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
              <span className="text-accent-green text-xs font-bold tracking-widest mb-2">{project.category}</span>
              <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
              <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                <ExternalLink size={16} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ 
    company: '', 
    name: '', 
    email: '', 
    phone: '', 
    category: '유튜브', 
    budget: '', 
    message: '' 
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('https://formspree.io/f/mgopzvpr', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        alert('문의가 접수되었습니다. 24시간 이내에 답변해 드리겠습니다.');
        setFormData({ company: '', name: '', email: '', phone: '', category: '유튜브', budget: '', message: '' });
      } else {
        alert('오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      alert('오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-32 px-6 bg-surface">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <span className="text-accent-blue font-bold tracking-widest text-xs uppercase mb-4 block">CONTACT</span>
          <h2 className="text-4xl md:text-5xl font-black mb-8 tracking-tight">당신의 프로젝트를<br />함께 고민합니다.</h2>
          <div className="space-y-6 text-text-sub font-light">
            <p className="flex items-center gap-4"><Mail size={18} className="text-accent-blue" /> info@quantum.kr</p>
            <p className="flex items-center gap-4"><Phone size={18} className="text-accent-blue" /> 010-9920-9934</p>
            <div className="pt-8 border-t border-white/10">
              <p className="text-sm mb-2 font-bold text-white">ADDRESS</p>
              <p className="text-sm">경기도 고양시 덕양구 향동 DMC스타비즈 117호</p>
            </div>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              name="company"
              placeholder="회사명"
              required
              className="w-full p-4 bg-bg border border-white/10 rounded-xl focus:outline-none focus:border-accent-blue transition-colors text-sm"
              value={formData.company}
              onChange={e => setFormData({...formData, company: e.target.value})}
            />
            <input
              type="text"
              name="name"
              placeholder="성함"
              required
              className="w-full p-4 bg-bg border border-white/10 rounded-xl focus:outline-none focus:border-accent-blue transition-colors text-sm"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="email"
              name="email"
              placeholder="이메일"
              required
              className="w-full p-4 bg-bg border border-white/10 rounded-xl focus:outline-none focus:border-accent-blue transition-colors text-sm"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />
            <input
              type="tel"
              name="phone"
              placeholder="연락처"
              required
              className="w-full p-4 bg-bg border border-white/10 rounded-xl focus:outline-none focus:border-accent-blue transition-colors text-sm"
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
            />
          </div>
          <select 
            name="category"
            className="w-full p-4 bg-bg border border-white/10 rounded-xl focus:outline-none focus:border-accent-blue transition-colors text-sm appearance-none"
            value={formData.category}
            onChange={e => setFormData({...formData, category: e.target.value})}
          >
            <option value="유튜브">유튜브 콘텐츠</option>
            <option value="광고">상업 광고 / 홍보</option>
            <option value="바이럴">바이럴 / 숏폼</option>
            <option value="기타">기타 문의</option>
          </select>
          <input
            type="text"
            name="budget"
            placeholder="예산 (선택)"
            className="w-full p-4 bg-bg border border-white/10 rounded-xl focus:outline-none focus:border-accent-blue transition-colors text-sm"
            value={formData.budget}
            onChange={e => setFormData({...formData, budget: e.target.value})}
          />
          <textarea
            name="message"
            placeholder="문의 내용을 상세히 적어주세요."
            className="w-full p-4 bg-bg border border-white/10 rounded-xl focus:outline-none focus:border-accent-blue transition-colors h-32 resize-none text-sm"
            value={formData.message}
            onChange={e => setFormData({...formData, message: e.target.value})}
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full p-5 bg-white text-black font-black rounded-xl hover:bg-accent-blue transition-all tracking-widest text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
          </button>
        </form>
      </div>
    </section>
  );
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([
    { role: 'bot', text: '안녕하세요! 퀀텀 AI 어시스턴트입니다. 프로젝트 기획이나 제작에 대해 궁금한 점이 있으신가요?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const model = "gemini-3-flash-preview";
      const response = await ai.models.generateContent({
        model,
        contents: [
          { role: 'user', parts: [{ text: `당신은 종합 디지털 콘텐츠 제작사 '퀀텀(QUANTUM)'의 상담 챗봇입니다. 퀀텀은 광고, 홍보, 유튜브, 모션그래픽 영상 기획 및 제작을 전문으로 합니다. "데이터로 기획하고 감각으로 완성합니다"라는 철학을 가지고 있습니다. 친절하고 전문적인 어조로 답변하세요. 답변은 한국어로 하세요. 사용자의 질문: ${userMsg}` }] }
        ],
      });

      const botText = response.text || "죄송합니다. 현재 상담이 원활하지 않습니다. 잠시 후 다시 시도해주세요.";
      setMessages(prev => [...prev, { role: 'bot', text: botText }]);
    } catch (error) {
      console.error("Chatbot error:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "오류가 발생했습니다. 직접 문의하기를 이용해주세요." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-10 right-10 w-16 h-16 bg-white text-black rounded-full flex items-center justify-center shadow-2xl z-[100]"
      >
        <MessageSquare size={28} />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-28 right-6 md:right-10 w-[90vw] md:w-[400px] h-[600px] bg-bg border border-white/10 rounded-3xl shadow-2xl flex flex-col z-[101] overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 bg-surface flex justify-between items-center border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <span className="text-xs font-black text-black">QT</span>
                </div>
                <div>
                  <p className="font-bold text-sm">QUANTUM AI</p>
                  <p className="text-[10px] text-accent-green">Online</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/40 hover:text-white">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-accent-blue text-black rounded-tr-none' : 'bg-surface border border-white/5 text-text-main rounded-tl-none'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-surface border border-white/5 p-4 rounded-2xl rounded-tl-none">
                    <div className="flex gap-1.5">
                      <div className="w-1.5 h-1.5 bg-accent-blue rounded-full animate-pulse" />
                      <div className="w-1.5 h-1.5 bg-accent-blue rounded-full animate-pulse [animation-delay:0.2s]" />
                      <div className="w-1.5 h-1.5 bg-accent-blue rounded-full animate-pulse [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-6 border-t border-white/5 bg-surface/50">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyPress={e => e.key === 'Enter' && handleSend()}
                  placeholder="메시지를 입력하세요..."
                  className="flex-1 bg-bg border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent-blue"
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading}
                  className="w-12 h-12 bg-white text-black rounded-xl flex items-center justify-center hover:bg-accent-blue transition-all disabled:opacity-50"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-bg selection:bg-accent-blue/30">
      <Header />
      <Hero />
      <WhyUs />
      <Works />
      
      {/* About Section */}
      <section id="about" className="py-32 px-6 bg-bg border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-center">
          <div className="flex-1">
            <span className="text-accent-blue font-bold tracking-widest text-xs uppercase mb-4 block">ABOUT US</span>
            <h2 className="text-4xl md:text-6xl font-black mb-10 tracking-tight leading-tight">변화는 발빠르게,<br />철학은 뚜렷하게.</h2>
            <p className="text-text-sub text-lg font-light leading-relaxed mb-8">
              퀀텀은 단순히 영상을 만드는 프로덕션이 아닙니다. 우리는 고객사의 비즈니스 목표를 이해하고, 
              그 목표를 달성하기 위한 최적의 시각적 언어를 설계합니다. 300편 이상의 상업 광고와 콘텐츠 제작 경험은 
              우리의 가장 강력한 자산입니다.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-3xl font-black text-accent-blue mb-2">300+</p>
                <p className="text-xs text-text-sub uppercase tracking-widest">Projects Completed</p>
              </div>
              <div>
                <p className="text-3xl font-black text-accent-green mb-2">1.2M</p>
                <p className="text-xs text-text-sub uppercase tracking-widest">Max View Count</p>
              </div>
            </div>
          </div>
          <div className="flex-1 w-full aspect-square bg-surface rounded-3xl overflow-hidden relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/20 to-transparent z-10" />
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000" 
              alt="Creative Team" 
              className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      <Contact />
      
      <footer className="py-20 px-6 text-center border-t border-white/5">
        <div className="flex items-center justify-center gap-2 text-2xl font-black tracking-tighter text-text-main mb-8">
          <div className="w-8 h-8 bg-accent-blue rounded-lg flex items-center justify-center">
            <Target className="text-black" size={20} />
          </div>
          <span>QUANTUM <span className="text-accent-blue">STUDIO</span></span>
        </div>
        <div className="flex justify-center gap-10 mb-12">
          {['WORKS', 'WHY US', 'ABOUT', 'CONTACT'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '')}`} className="text-xs font-bold text-text-sub hover:text-white transition-colors tracking-widest">
              {item}
            </a>
          ))}
        </div>
        <div className="flex justify-center gap-6 mb-12">
          <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-text-sub hover:text-white hover:border-white transition-all"><Youtube size={18} /></a>
          <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-text-sub hover:text-white hover:border-white transition-all"><Mail size={18} /></a>
          <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-text-sub hover:text-white hover:border-white transition-all"><Phone size={18} /></a>
        </div>
        <p className="text-[10px] text-gray-600 tracking-widest">© 2026 QUANTUM STUDIO. ALL RIGHTS RESERVED.</p>
      </footer>

      <Chatbot />
    </div>
  );
}
