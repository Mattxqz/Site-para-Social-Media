/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from 'motion/react';
import { 
  Video, 
  Camera, 
  Layers, 
  Instagram, 
  Award, 
  ArrowRight, 
  Menu, 
  X,
  Play,
  Mail,
  Linkedin,
  MapPin
} from 'lucide-react';
import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  
  const scrollRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);
  const heroTranslate = useTransform(scrollYProgress, [0, 0.3], [0, -100]);

  useEffect(() => {
    // Simulating a premium loader
    const timer = setTimeout(() => setIsLoading(false), 2000);
    
    return () => {
      clearTimeout(timer);
    };
  }, []);

  const services = [
    { 
      title: "Captação & Edição", 
      icon: <Video className="w-6 h-6" />, 
      desc: "Narrativas visuais que capturam a essência de cada momento com precisão técnica." 
    },
    { 
      title: "Aftermovies", 
      icon: <Play className="w-6 h-6" />, 
      desc: "A energia do seu evento imortalizada em produções cinematográficas envolventes." 
    },
    { 
      title: "Fotografia", 
      icon: <Camera className="w-6 h-6" />, 
      desc: "Clicks profissionais que transcendem a imagem, contando histórias através da luz." 
    },
    { 
      title: "Branding & Rebranding", 
      icon: <Layers className="w-6 h-6" />, 
      desc: "Gestão estratégica de marca para reposicionar sua autoridade no mercado." 
    },
    { 
      title: "Social Media", 
      icon: <Instagram className="w-6 h-6" />, 
      desc: "Conteúdo autêntico e estético desenhado para engajamento e impacto real." 
    },
    { 
      title: "Projetos Comerciais", 
      icon: <Award className="w-6 h-6" />, 
      desc: "Soluções completas para cobertura de eventos e produções publicitárias de elite." 
    },
  ];

  const portfolio = [
    { 
      id: 1,
      type: 'video', 
      title: 'Aftermovie: V4 Company SP', 
      category: 'Marketing & Business', 
      img: 'https://img.youtube.com/vi/D_hg2XWBKc0/maxresdefault.jpg',
      videoUrl: 'https://www.youtube.com/embed/D_hg2XWBKc0', 
      description: 'Cobertura dinâmica capturando a essência de um dos maiores ecossistemas de marketing do Brasil.'
    },
    { 
      id: 2,
      type: 'video', 
      title: 'Aftermovie: Evento Corporativo Premium', 
      category: 'Corporativo', 
      img: 'https://img.youtube.com/vi/-tfqfB8Zdbk/maxresdefault.jpg',
      videoUrl: 'https://www.youtube.com/embed/-tfqfB8Zdbk',
      description: 'Produção focada em autoridade e impacto visual para eventos de alta gestão.'
    },
    { 
      id: 3,
      type: 'video', 
      title: 'Aftermovie: Live Experience', 
      category: 'Festivais & Show', 
      img: 'https://img.youtube.com/vi/KX0gJzr1SEM/maxresdefault.jpg',
      videoUrl: 'https://www.youtube.com/embed/KX0gJzr1SEM',
      description: 'Imersão completa na energia e atmosfera de eventos de larga escala.'
    },
    { 
      id: 4,
      type: 'video', 
      title: 'Aftermovie: Polenta Rock Show', 
      category: 'Música & Eventos', 
      img: 'https://img.youtube.com/vi/ir7RiCNqZ2A/maxresdefault.jpg',
      videoUrl: 'https://www.youtube.com/embed/ir7RiCNqZ2A', 
      description: 'Cobertura intensa e cinematográfica para produções de entretenimento e rock n roll.'
    },
    { 
      id: 5,
      type: 'photo', 
      title: 'Commercial: Falcão Futsal', 
      category: 'Branding & Esporte', 
      img: '/falcao_01.jpg',
      description: 'Direção de arte e captura de autoridade para um dos maiores ícones do esporte mundial.'
    },
    { 
      id: 6,
      type: 'photo', 
      title: 'Event: Expert Integrado', 
      category: 'Corporativo', 
      img: '/expert_01.jpg', 
      description: 'Cobertura dinâmica capturando a essência de eventos corporativos de alto impacto.'
    },
    { 
      id: 7,
      type: 'photo', 
      title: 'Institutional: Privato', 
      category: 'Lifestyle & Business', 
      img: '/privato_01.jpg',
      description: 'Fotografia institucional focada em posicionamento premium e sofisticação de marca.'
    },
    { 
      id: 8,
      type: 'photo', 
      title: 'Expert: Live Action', 
      category: 'Corporativo', 
      img: '/expert_02.jpg',
      description: 'Momentos decisivos e conexões reais registrados em produções de larga escala.'
    },
    { 
      id: 9,
      type: 'photo', 
      title: 'Privato: Brand Details', 
      category: 'Experience', 
      img: '/privato_02.jpg',
      description: 'Capturando detalhes que contam a história e reforçam a identidade de marcas exclusivas.'
    },
  ];

  const whatsappLink = "https://wa.me/5511941486250";
  const instagramLink = "https://www.instagram.com/viniciusfortunato_";

  const handleWhatsAppSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const type = formData.get('type');
    const message = formData.get('message');
    
    const text = `*Novo Briefing - Act Studios*%0A%0A*Nome:* ${name}%0A*Serviço:* ${type}%0A*Objetivo:* ${message}`;
    window.open(`${whatsappLink}?text=${text}`, '_blank');
  };

  return (
    <div 
      className="relative min-h-screen bg-onyx flex flex-col font-sans overflow-x-hidden selection:bg-gold selection:text-onyx transition-colors duration-1000"
    >
      {/* Intro Loader */}
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8, ease: "circOut" } }}
            className="fixed inset-0 z-[1000] bg-onyx flex flex-col items-center justify-center"
          >
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "200px" }}
              className="h-[1px] bg-gold mb-8"
            />
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col items-center"
            >
              <img src="/logo-act.png" alt="Act Studios" className="h-12 w-auto mb-4 grayscale brightness-200" />
              <span className="text-[10px] uppercase tracking-[0.8em] font-light text-white/40">Loading Authority</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Texture & Atmosphere Overlay */}
      <div className="cinematic-grain" />
      
      {/* Media Modal Overlay (Video/Photo) */}
      <AnimatePresence>
        {activeProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-4 md:p-12 backdrop-blur-xl"
            onClick={() => setActiveProject(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-6xl aspect-video bg-onyx rounded-sm overflow-hidden shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="absolute top-4 right-4 z-50 p-2 bg-black/50 text-white hover:text-gold transition-colors rounded-full"
                onClick={() => setActiveProject(null)}
              >
                <X className="w-6 h-6" />
              </button>

              {activeProject.type === 'video' ? (
                activeProject.videoUrl.includes('youtube.com') || activeProject.videoUrl.includes('vimeo.com') ? (
                  <iframe 
                    src={activeProject.videoUrl} 
                    className="w-full h-full border-none"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                    title={activeProject.title}
                  ></iframe>
                ) : (
                  <video 
                    src={activeProject.videoUrl} 
                    className="w-full h-full object-contain"
                    controls
                    autoPlay
                  ></video>
                )
              ) : (
                <img 
                  src={activeProject.img} 
                  alt={activeProject.title} 
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              )}
              
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent">
                <h4 className="text-xl font-display font-bold text-white">{activeProject.title}</h4>
                <p className="text-sm text-white/60">{activeProject.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp Floating Button */}
      <motion.a 
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-8 left-8 z-[100] w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl transition-all duration-300"
      >
        <svg viewBox="0 0 24 24" className="w-7 h-7 text-white fill-current">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </motion.a>

      {/* Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="cinematic-glow top-[-10%] right-[-10%] w-[1000px] h-[1000px] bg-[#1a1a1a]" />
        <div className="cinematic-glow bottom-[-5%] left-[-5%] w-[800px] h-[800px] bg-[#222] opacity-20" />
      </div>

      {/* Right Edge Vertical Text */}
      <div className="text-rail floating">
        <span className="text-[9px] uppercase tracking-[0.5em] text-white/20 whitespace-nowrap italic font-medium">VINICIUS FORTUNATO &bull; ACT STUDIOS &bull; EST. 2018</span>
      </div>

      {/* Navigation */}
      <header className="glass-nav">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4"
        >
          <img src="/logo-act.png" alt="Act Studios Logo" className="h-8 md:h-10 w-auto object-contain" referrerPolicy="no-referrer" />
          <div className="h-8 w-[1px] bg-white/10 hidden md:block" />
          <div className="flex flex-col">
            <span className="meta-label">Diretor Criativo</span>
            <span className="text-sm md:text-xl font-light tracking-tighter uppercase">VINICIUS FORTUNATO<span className="font-bold text-gold">.</span></span>
          </div>
        </motion.div>

        {/* Desktop Links */}
        <nav className="hidden md:flex gap-10 text-[10px] uppercase tracking-[0.2em] font-medium text-[#aaa]">
          {['Início', 'Serviços', 'Trabalhos', 'Contato'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace('trabalhos', 'portfólio')}`} 
              className="nav-link hover:text-white"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 z-[60] bg-onyx/98 flex flex-col items-center justify-center gap-8 md:hidden"
        >
          {['Início', 'Serviços', 'Portfólio', 'Contato'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-2xl font-light tracking-tighter"
              onClick={() => setIsMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </motion.div>
      )}

      {/* Hero Section */}
      <section id="início" className="relative h-screen flex flex-col justify-center px-6 md:px-12 pt-12 relative z-10 overflow-hidden">
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-onyx z-10" />
          <img 
            src="/hero-background.jpg" 
            alt="Vinicius Fortunato em Ação" 
            className="w-full h-full object-cover grayscale-0 opacity-40 brightness-75 transition-all duration-[2000ms]"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="relative z-20 max-w-4xl">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { 
                opacity: 1,
                transition: { staggerChildren: 0.2, delayChildren: 0.3 }
              }
            }}
          >
            <motion.div 
              variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="h-[1px] w-12 bg-gold/50" />
              <span className="text-[11px] uppercase tracking-[0.5em] text-white/50 text-shimmer">Act Studios &bull; Vinicius Fortunato</span>
            </motion.div>
            
            <motion.h1 
              variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }}
              className="text-[50px] md:text-[100px] leading-[0.85] font-light tracking-tight mb-8 reveal-text"
            >
              A ARTE DO <br/>
              <span className="font-serif italic text-gold opacity-90 block mt-2">Impacto Visual.</span>
            </motion.h1>
            
            <motion.p 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              className="text-lg md:text-xl text-white/40 max-w-xl font-light leading-relaxed mb-12"
            >
              Não fazemos apenas vídeos. Construímos a autoridade que sua marca merece através de narrativas cinematográficas e posicionamento estratégico.
            </motion.p>
            
            <motion.div 
              variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } }}
              className="flex flex-col sm:flex-row items-center gap-8"
            >
              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(197, 160, 89, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.open(whatsappLink, '_blank')} 
                className="px-10 py-5 bg-white text-black text-[11px] uppercase font-bold tracking-[0.3em] rounded-sm hover:bg-gold hover:text-white transition-all duration-500 shadow-xl"
              >
                Agendar Consultoria
              </motion.button>
              <a 
                href="#portfólio" 
                className="flex items-center gap-3 group text-[11px] uppercase tracking-[0.3em] font-bold text-white/40 hover:text-white transition-all"
              >
                Explorar Portfolio <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Manifesto Section */}
      <section className="py-32 px-6 md:px-12 relative z-10 border-b border-white/5 bg-[#080808]">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <span className="meta-label">Visão Criativa</span>
            <blockquote className="text-3xl md:text-5xl font-serif italic font-light leading-tight text-white/80">
              "Imagens passam, mas a autoridade permanece. Meu trabalho é garantir que sua marca seja não apenas vista, mas <span className="text-white not-italic font-sans font-black">RESPEITADA</span>."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <span className="w-12 h-[1px] bg-gold/50" />
              <p className="text-xs font-bold tracking-[0.4em] text-gold uppercase">Vinicius Fortunato</p>
              <span className="w-12 h-[1px] bg-gold/50" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="serviços" className="py-32 px-6 md:px-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="section-label">
            <div className="section-label-bar" />
            <span className="section-label-text">Ecosistema Act Studios</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-light tracking-tight mb-24 lg:w-2/3 leading-tight">SOLUÇÕES <br/><span className="text-gold italic font-serif">PROFISSIONAIS.</span></h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.8,
                  delay: i * 0.1,
                  type: "spring",
                  stiffness: 80
                }}
                whileHover={{ 
                  scale: 1.02, 
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  y: -5
                }}
                className="immersive-card p-12 group transition-all duration-700"
              >
                <motion.div 
                  whileHover={{ rotate: 15, scale: 1.1 }}
                  className="text-gold mb-10 origin-left inline-block"
                >
                  {service.icon}
                </motion.div>
                <h3 className="text-xs uppercase tracking-[0.3em] font-black mb-6 group-hover:text-gold transition-colors">{service.title}</h3>
                <p className="text-[15px] text-white/40 leading-relaxed font-light group-hover:text-white/70 transition-all">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Portfolio */}
      <section id="portfólio" className="py-32 px-6 md:px-12 relative z-10 bg-[#060606]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-24">
            <div>
              <div className="section-label">
                <div className="section-label-bar" />
                <span className="section-label-text">Obras Selecionadas</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-light tracking-tight mt-6">PORTFOLIO.</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolio.map((project, idx) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 100, rotateX: -20, scale: 0.8 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  duration: 1.2, 
                  delay: (idx % 3) * 0.2,
                  ease: [0.16, 1, 0.3, 1] 
                }}
                whileHover={{ 
                  y: -20, 
                  rotateX: 10, 
                  rotateY: -5,
                  scale: 1.02,
                  transition: { duration: 0.4 } 
                }}
                className="immersive-card group cursor-pointer aspect-[4/5] sm:aspect-square perspective-1000"
                onClick={() => setActiveProject(project)}
              >
                <div className="absolute inset-0 overflow-hidden">
                  <img 
                    src={project.img} 
                    alt={project.title}
                    className="w-full h-full object-cover grayscale opacity-30 group-hover:opacity-60 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-out"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-onyx via-transparent to-transparent opacity-90 z-10" />
                
                {project.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 z-20">
                    <motion.div 
                      whileHover={{ scale: 1.2, rotate: 90 }}
                      className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center pl-1 backdrop-blur-md bg-white/5"
                    >
                      <Play className="w-6 h-6 text-white fill-white" />
                    </motion.div>
                  </div>
                )}

                <div className="absolute bottom-10 left-10 right-10 z-30">
                  <motion.p 
                    initial={{ opacity: 0.6 }}
                    whileHover={{ opacity: 1, color: "#c5a059" }}
                    className="text-[10px] uppercase tracking-[0.3em] text-gold mb-3 font-black transition-colors"
                  >
                    {project.category}
                  </motion.p>
                  <h3 className="text-sm font-bold uppercase tracking-[0.1em] leading-tight group-hover:text-gold transition-colors">{project.title}</h3>
                  <div className="overflow-hidden">
                    <p className="text-[11px] text-white/40 mt-4 font-light translate-y-full group-hover:translate-y-0 transition-transform duration-500 leading-relaxed uppercase tracking-widest">
                      {project.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-32 px-6 md:px-12 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/2">
            <div className="section-label">
              <div className="section-label-bar" />
              <span className="section-label-text">Conexão Digital</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-light tracking-tighter mt-4 mb-8 leading-none">PRONTO PARA O <br />PRÓXIMO <span className="italic font-serif text-gold">NÍVEL?</span></h2>
            
            <div className="flex gap-12 mt-16">
              <div>
                <p className="text-[9px] uppercase tracking-widest text-white/40 mb-2">Location</p>
                <p className="text-[11px] font-medium tracking-wide">São Paulo / BR</p>
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-widest text-white/40 mb-2">Availability</p>
                <p className="text-[11px] font-medium text-green-400 tracking-wide">Booking 2026</p>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 bg-white/[0.03] border border-white/10 p-8 md:p-12 rounded-sm h-fit">
            <form className="space-y-8" onSubmit={handleWhatsAppSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[9px] uppercase tracking-widest text-white/40 block">Identidade</label>
                  <input name="name" type="text" className="w-full bg-transparent border-b border-white/20 py-2 focus:border-gold outline-none transition-colors text-sm font-light" placeholder="Seu nome" required />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] uppercase tracking-widest text-white/40 block">Briefing</label>
                  <select name="type" className="w-full bg-transparent border-b border-white/20 py-2 focus:border-gold outline-none transition-colors text-sm font-light">
                    <option className="bg-onyx">Produção Audiovisual</option>
                    <option className="bg-onyx">Rebranding Estratégico</option>
                    <option className="bg-onyx">Fotografia Profissional</option>
                    <option className="bg-onyx">Conteúdo Social</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[9px] uppercase tracking-widest text-white/40 block">Objetivo</label>
                <textarea name="message" rows={3} className="w-full bg-transparent border-b border-white/20 py-2 focus:border-gold outline-none transition-colors text-sm font-light resize-none" placeholder="Conte-nos sobre o projeto..." required></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-white text-black text-[10px] uppercase font-bold tracking-[0.2em] rounded-sm hover:bg-gold hover:text-white transition-all duration-500">
                Iniciar Briefing
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full px-6 md:px-12 py-12 flex flex-col md:flex-row justify-between items-end z-50 border-t border-white/5 relative">
        <div className="flex gap-12 text-left w-full md:w-auto mb-8 md:mb-0">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#555] font-bold">ACT STUDIOS</p>
            <p className="text-[9px] uppercase tracking-widest text-white/20 mt-2">© 2026 Vinicius Fortunato</p>
          </div>
          <div className="flex gap-4">
            <a href={instagramLink} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all"><Instagram className="w-3 h-3" /></a>
          
          </div>
        </div>
        
        <div className="flex items-center gap-6 text-right">
          <div className="hidden sm:block">
            <p className="text-[9px] uppercase tracking-widest text-white/40 mb-1 italic">Crafted for Excellence</p>
            <p className="text-sm font-display font-medium tracking-tighter">viniciusfortunatocomercial@gmail.com</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
