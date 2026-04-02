import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Instagram, MapPin, Mail, ArrowRight, ChevronRight } from 'lucide-react';
import { collection, query, orderBy, onSnapshot, doc } from 'firebase/firestore';
import { db } from './firebase';
import { cn } from './lib/utils';
import Admin from './components/Admin';

// --- Types ---
interface Project {
  id: string;
  title: string;
  category: 'sculpture' | 'architecture' | 'interior';
  imageUrl: string;
  description: string;
  year: string;
}

interface SocialSettings {
  instagram: string;
  kakao: string;
}

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [socialSettings, setSocialSettings] = useState<SocialSettings>({ instagram: '#', kakao: '#' });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    const unsubscribe = onSnapshot(doc(db, 'settings', 'social'), (doc) => {
      if (doc.exists()) {
        setSocialSettings(doc.data() as SocialSettings);
      }
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      unsubscribe();
    };
  }, []);

  const navLinks = [
    { name: '홈', href: '#home' },
    { name: '소개', href: '#about' },
    { name: '포트폴리오', href: '#portfolio' },
    { name: '문의', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 py-4",
      isScrolled ? "bg-black/90 backdrop-blur-md border-b border-white/10 py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="#home" className="text-2xl font-serif font-bold tracking-tighter flex items-center gap-2">
          <span className="text-gold">JEIL</span>
          <span className="text-white">METAL</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-white/70 hover:text-gold transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="px-5 py-2 bg-gold text-black text-sm font-bold rounded-sm hover:bg-gold-light transition-all"
          >
            상담 신청
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-black border-b border-white/10 p-6 md:hidden flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-white/80 hover:text-gold"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?auto=format&fit=crop&q=80&w=1920"
          alt="Metal Architecture"
          className="w-full h-full object-cover opacity-40 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-gold font-bold tracking-[0.3em] text-sm mb-4 block">PREMIUM METAL CRAFTSMANSHIP</span>
          <h1 className="text-5xl md:text-8xl font-serif font-bold mb-8 leading-tight">
            금속에 <span className="text-gold-gradient">영혼</span>을<br />불어넣다
          </h1>
          <p className="text-lg md:text-xl text-white/60 mb-10 max-w-3xl mx-auto font-light leading-relaxed">
            제일금속은 30년 전통의 장인 정신과 현대적인 디자인 감각을 결합하여<br className="hidden md:block" /> 
            공간의 품격을 높이는 최상의 금속 조형물과 고객이 원하는 디자인을 완성합니다.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#portfolio"
              className="group px-8 py-4 bg-gold text-black font-bold rounded-sm flex items-center gap-2 hover:bg-gold-light transition-all w-full sm:w-auto justify-center"
            >
              포트폴리오 보기
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#about"
              className="px-8 py-4 border border-white/20 text-white font-bold rounded-sm hover:bg-white/10 transition-all w-full sm:w-auto justify-center"
            >
              회사 소개
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent" />
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 px-6 bg-black">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-gold font-bold tracking-widest text-xs mb-4 block">OUR PHILOSOPHY</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">
            단순한 금속이 아닌,<br />예술로서의 조형
          </h2>
          <div className="space-y-6 text-white/70 leading-relaxed font-light">
            <p>
              제일금속은 금속이 가진 차가운 물성 속에 따뜻한 예술적 가치를 담아냅니다. 
              우리는 재료의 본질을 깊이 이해하고, 정교한 가공 기술을 통해 
              상상 그 이상의 결과물을 만들어냅니다.
            </p>
            <p>
              공공 조형물부터 상업 공간 인테리어, 특수 건축 구조물까지 
              제일금속의 손길이 닿는 모든 곳은 하나의 작품이 됩니다.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-8 mt-12">
            <div>
              <div className="text-3xl font-serif text-gold mb-2">30+</div>
              <div className="text-xs text-white/40 uppercase tracking-widest">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-serif text-gold mb-2">500+</div>
              <div className="text-xs text-white/40 uppercase tracking-widest">Projects Completed</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-square"
        >
          <div className="absolute -inset-4 border border-gold/20 rounded-sm" />
          <img
            src="https://images.unsplash.com/photo-1569336415962-a4bd4f79c3f2?auto=format&fit=crop&q=80&w=1000"
            alt="Craftsmanship"
            className="w-full h-full object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-8 -left-8 glass-card p-6 max-w-[240px]">
            <p className="text-sm font-serif italic text-white/90">
              "금속은 정직합니다. 두드린 만큼 빛나고, 정성을 들인 만큼 깊어집니다."
            </p>
            <p className="text-[10px] text-gold mt-4 font-bold tracking-widest uppercase">— Master Artisan, Jeil Metal</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filter, setFilter] = useState<Project['category'] | 'all'>('all');
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const q = query(collection(db, 'projects'), orderBy('year', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const projectsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Project[];
      setProjects(projectsData);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  const categories = [
    { id: 'all', name: '전체' },
    { id: 'sculpture', name: '조형물' },
    { id: 'architecture', name: '건축구조' },
    { id: 'interior', name: '인테리어' },
  ];

  return (
    <section id="portfolio" className="py-24 px-6 bg-[#050505]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold font-bold tracking-widest text-xs mb-4 block">OUR WORKS</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">포트폴리오</h2>
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id as any)}
                className={cn(
                  "px-6 py-2 text-sm font-medium transition-all rounded-full border",
                  filter === cat.id 
                    ? "bg-gold border-gold text-black" 
                    : "border-white/10 text-white/60 hover:border-white/30"
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-24 text-gold">로딩 중...</div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative aspect-[4/5] overflow-hidden rounded-sm bg-zinc-900"
                >
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                  <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-gold text-[10px] font-bold tracking-widest uppercase mb-2 block">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-serif font-bold text-white mb-2">{project.title}</h3>
                    <p className="text-sm text-white/60 line-clamp-2 font-light mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {project.description}
                    </p>
                    <div className="flex items-center gap-2 text-gold text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      자세히 보기 <ChevronRight className="w-3 h-3" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
        
        {!loading && filteredProjects.length === 0 && (
          <div className="text-center py-24 text-white/20 font-light">
            등록된 프로젝트가 없습니다.
          </div>
        )}
      </div>
    </section>
  );
};

const Contact = () => {
  const [socialSettings, setSocialSettings] = useState<SocialSettings>({ instagram: '#', kakao: '#' });

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'settings', 'social'), (doc) => {
      if (doc.exists()) {
        setSocialSettings(doc.data() as SocialSettings);
      }
    });
    return () => unsubscribe();
  }, []);

  return (
    <section id="contact" className="py-24 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold font-bold tracking-widest text-xs mb-4 block">GET IN TOUCH</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">프로젝트 문의</h2>
            <p className="text-white/60 mb-12 font-light leading-relaxed">
              조형물 제작, 건축 금속, 인테리어 디자인 등 금속과 관련된 모든 프로젝트를 환영합니다. 
              전문가와 상담하여 당신의 아이디어를 현실로 만드세요.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gold shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white mb-1">본사 및 공장</h4>
                  <p className="text-sm text-white/50 font-light">경기도 의정부시 산단로76번길 (산업단지내)</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gold shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white mb-1">대표 번호</h4>
                  <p className="text-sm text-white/50 font-light">010-4703-9403</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gold shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white mb-1">이메일</h4>
                  <p className="text-sm text-white/50 font-light">kws778@naver.com</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-12">
              <a 
                href={socialSettings.instagram} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-gold hover:border-gold transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href={socialSettings.kakao} 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-4 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-gold hover:border-gold transition-all text-xs font-bold"
              >
                Kakaotalk
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card p-8 md:p-12 rounded-sm"
          >
            <form 
              action="https://formspree.io/f/mgopzgng"
              method="POST"
              className="space-y-6"
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest">성함</label>
                  <input 
                    name="name"
                    required
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-white focus:border-gold outline-none transition-colors" 
                    placeholder="홍길동" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest">연락처</label>
                  <input 
                    name="phone"
                    required
                    type="tel" 
                    className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-white focus:border-gold outline-none transition-colors" 
                    placeholder="010-0000-0000" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest">문의 유형</label>
                <select 
                  name="type"
                  className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-white focus:border-gold outline-none transition-colors appearance-none"
                >
                  <option className="bg-zinc-900">조형물 제작</option>
                  <option className="bg-zinc-900">건축 금속</option>
                  <option className="bg-zinc-900">인테리어</option>
                  <option className="bg-zinc-900">기타</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest">문의 내용</label>
                <textarea 
                  name="message"
                  required
                  rows={4} 
                  className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-white focus:border-gold outline-none transition-colors" 
                  placeholder="프로젝트에 대해 설명해주세요."
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full py-4 bg-gold text-black font-bold rounded-sm hover:bg-gold-light transition-all"
              >
                문의 보내기
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-white/10 bg-black">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <div className="text-xl font-serif font-bold tracking-tighter mb-2">
            <span className="text-gold">JEIL</span>
            <span className="text-white">METAL</span>
          </div>
          <p className="text-[10px] text-white/40 tracking-widest uppercase">© 2024 Jeil Metal. All Rights Reserved.</p>
        </div>
        
        <div className="flex gap-8 text-[10px] font-bold tracking-widest uppercase text-white/40">
          <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          <Link to="/admin" className="hover:text-gold transition-colors">Admin Login</Link>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  const [socialSettings, setSocialSettings] = useState<SocialSettings>({ instagram: '#', kakao: '#' });

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'settings', 'social'), (doc) => {
      if (doc.exists()) {
        setSocialSettings(doc.data() as SocialSettings);
      }
    });
    return () => unsubscribe();
  }, []);

  return (
    <Router>
      <div className="relative">
        <Routes>
          <Route path="/" element={
            <>
              <Navbar />
              <main>
                <Hero />
                <About />
                <Portfolio />
                <Contact />
              </main>
              <Footer />
              
              {/* Floating Action Button (Kakao) */}
              <a
                href={socialSettings.kakao}
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-8 right-8 w-14 h-14 bg-[#FEE500] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-50"
                title="카카오톡 상담"
              >
                <div className="w-7 h-7 bg-black rounded-full flex items-center justify-center">
                  <span className="text-[8px] text-[#FEE500] font-black">TALK</span>
                </div>
              </a>
            </>
          } />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </Router>
  );
}
