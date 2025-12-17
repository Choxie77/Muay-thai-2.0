import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { 
  Menu, 
  X, 
  Trophy, 
  MapPin, 
  Clock, 
  Shield, 
  Zap, 
  Target, 
  ArrowRight, 
  Instagram, 
  Facebook, 
  Youtube,
  Dumbbell
} from 'lucide-react';

// --- Types ---
interface NavItemProps {
  label: string;
  href: string;
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

// --- Components ---

const GrainOverlay = () => (
  <div className="grain-overlay mix-blend-overlay fixed inset-0 pointer-events-none z-[100]" />
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: NavItemProps[] = [
    { label: 'Training', href: '#training' },
    { label: 'Fighters', href: '#fighters' },
    { label: 'History', href: '#history' },
    { label: 'Location', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${isScrolled ? 'bg-muay-black/90 backdrop-blur-md border-muay-red/20 py-4' : 'bg-transparent border-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 bg-muay-red flex items-center justify-center transform skew-x-[-10deg] group-hover:scale-110 transition-transform duration-200">
            <span className="font-display font-bold text-white skew-x-[10deg]">S</span>
          </div>
          <span className="font-display font-bold text-2xl tracking-tighter text-muay-bone group-hover:text-white transition-colors">
            SASIPRAPA
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="font-sans text-sm font-medium text-muay-bone/70 hover:text-muay-red transition-colors uppercase tracking-widest relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-muay-red group-hover:w-full transition-all duration-300" />
            </a>
          ))}
          <button className="bg-muay-bone text-muay-black px-6 py-2 font-display font-bold text-sm uppercase tracking-wider hover:bg-muay-red hover:text-white transition-all duration-300 skew-x-[-10deg]">
            <span className="skew-x-[10deg] inline-block">Book Class</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-muay-bone hover:text-muay-red transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-muay-black border-b border-muay-red/20 p-6 flex flex-col gap-4 md:hidden"
        >
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="font-display text-2xl font-bold text-muay-bone hover:text-muay-red uppercase"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.1]);

  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Parallax */}
      <motion.div 
        style={{ y, scale, opacity }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-muay-black via-muay-black/50 to-transparent z-10" />
        <div className="absolute inset-0 bg-muay-red/20 mix-blend-overlay z-10" />
        <img 
          src="https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2069&auto=format&fit=crop" 
          alt="Muay Thai Fighters sparring" 
          className="w-full h-full object-cover grayscale contrast-125 brightness-75"
        />
      </motion.div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 z-10 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full mt-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-muay-red font-sans font-semibold tracking-[0.2em] text-sm md:text-base mb-4 flex items-center gap-2">
            <span className="w-8 h-[2px] bg-muay-red inline-block"></span>
            BANGKOK, THAILAND
          </h2>
          <h1 className="font-display font-bold text-6xl md:text-9xl text-muay-bone uppercase leading-[0.85] tracking-tight mb-8">
            Forged in <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-muay-red to-red-600">The Ring</span>
          </h1>
          
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
            <p className="font-sans text-muay-dim max-w-md text-lg leading-relaxed border-l-2 border-muay-red/50 pl-4">
              Sasiprapa Gym represents the authentic soul of Muay Thai. 
              Discipline, technique, and the warrior spirit since 1965.
            </p>
            
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative bg-muay-bone text-muay-black px-8 py-4 font-display font-bold text-lg uppercase tracking-wider overflow-hidden"
            >
              <div className="absolute inset-0 w-full h-full bg-muay-red translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 ease-out skew-x-[-20deg]" />
              <span className="relative z-10 group-hover:text-white transition-colors flex items-center gap-2">
                Start Journey <ArrowRight size={20} />
              </span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-muay-dim">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-muay-red to-transparent" />
      </motion.div>
    </div>
  );
};

const Marquee = () => {
  return (
    <div className="w-full bg-muay-red py-4 overflow-hidden border-y border-muay-bone/10 relative z-30">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex items-center gap-8 mx-4">
            <span className="font-display font-bold text-2xl md:text-4xl text-muay-black uppercase italic">
              Legacy of Champions
            </span>
            <Trophy className="text-muay-black/50" size={24} />
            <span className="font-display font-bold text-2xl md:text-4xl text-transparent stroke-text uppercase italic">
              Authentic Muay Thai
            </span>
            <Shield className="text-muay-black/50" size={24} />
          </div>
        ))}
      </div>
      <style>{`
        .stroke-text {
          -webkit-text-stroke: 1px #0a0a0a;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </div>
  );
};

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative p-8 border border-muay-bone/10 bg-muay-charcoal/50 hover:bg-muay-charcoal transition-colors duration-300"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <span className="font-display text-6xl font-bold">0{index + 1}</span>
      </div>
      
      <div className="mb-6 text-muay-red group-hover:text-white transition-colors duration-300 transform group-hover:-translate-y-1">
        {icon}
      </div>
      
      <h3 className="font-display font-bold text-2xl text-muay-bone mb-4 uppercase group-hover:text-muay-red transition-colors">
        {title}
      </h3>
      
      <p className="font-sans text-muay-dim text-sm leading-relaxed group-hover:text-muay-bone/80 transition-colors">
        {description}
      </p>

      {/* Hover decoration */}
      <div className="absolute bottom-0 left-0 w-0 h-1 bg-muay-red group-hover:w-full transition-all duration-300 ease-out" />
    </motion.div>
  );
};

const SectionHeader = ({ title, subtitle }: { title: string, subtitle: string }) => (
  <div className="mb-16 border-l-4 border-muay-red pl-6">
    <motion.h4 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="text-muay-red font-sans font-semibold tracking-widest uppercase text-xs mb-2"
    >
      {subtitle}
    </motion.h4>
    <motion.h2 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className="font-display font-bold text-4xl md:text-5xl text-muay-bone uppercase"
    >
      {title}
    </motion.h2>
  </div>
);

const TrainingSection = () => {
  return (
    <section id="training" className="py-24 relative bg-muay-black">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader title="Discipline & Power" subtitle="Our Programs" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard 
            index={0}
            icon={<Target size={32} />}
            title="Beginner Course"
            description="Build the foundation. Learn proper stance, movement, and basic strikes in a controlled environment."
          />
          <FeatureCard 
            index={1}
            icon={<Zap size={32} />}
            title="Advanced Tactics"
            description="For experienced Nak Muay. Focus on clinching, sparring IQ, and fight-ready conditioning."
          />
          <FeatureCard 
            index={2}
            icon={<Dumbbell size={32} />}
            title="Strength & Conditioning"
            description="Traditional Thai-style conditioning mixed with modern sports science to build explosive power."
          />
          <FeatureCard 
            index={3}
            icon={<Trophy size={32} />}
            title="Fight Camp"
            description="Full immersion. Live, eat, and train like a professional fighter preparing for the stadium."
          />
        </div>
      </div>
    </section>
  );
};

const DualSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="history" className="py-0 relative flex flex-col md:flex-row h-auto md:h-[80vh]">
      {/* Left: Image */}
      <div className="w-full md:w-1/2 relative h-[50vh] md:h-full overflow-hidden group">
        <div className="absolute inset-0 bg-muay-red/30 mix-blend-multiply z-10 group-hover:bg-transparent transition-colors duration-700" />
        <img 
          src="https://images.unsplash.com/photo-1595078475328-1ab05d0a6a0e?q=80&w=2000&auto=format&fit=crop" 
          alt="Vintage Muay Thai"
          className="w-full h-full object-cover grayscale contrast-125 transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          <h2 className="font-display font-bold text-8xl md:text-[10rem] text-transparent stroke-text-white opacity-20">
            1965
          </h2>
        </div>
      </div>

      {/* Right: Content */}
      <div ref={ref} className="w-full md:w-1/2 bg-muay-charcoal flex flex-col justify-center p-12 md:p-24 border-l border-muay-bone/10">
        <motion.div
          style={{
            transform: isInView ? "none" : "translateX(50px)",
            opacity: isInView ? 1 : 0,
            transition: "all 0.8s cubic-bezier(0.17, 0.55, 0.55, 1) 0.2s"
          }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-[1px] bg-muay-red" />
            <span className="font-sans text-muay-red uppercase tracking-widest text-sm font-semibold">The Heritage</span>
          </div>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-muay-bone mb-8 uppercase leading-tight">
            Half a Century of <br/> <span className="text-muay-red">Stadium Glory</span>
          </h2>
          <p className="font-sans text-muay-dim text-lg leading-relaxed mb-8">
            Sasiprapa is not just a gym; it is an institution. Founded by the legendary Chanai Pongsupha, we have produced champions across Rajadamnern and Lumpinee stadiums for decades. 
            Here, you don't just hit pads—you inherit a legacy.
          </p>
          <button className="flex items-center gap-3 text-muay-bone font-display font-bold uppercase tracking-wider hover:text-muay-red transition-colors group">
            Explore History <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
      <style>{`
        .stroke-text-white {
          -webkit-text-stroke: 2px rgba(255,255,255,0.5);
        }
      `}</style>
    </section>
  );
};

const FightersGrid = () => {
  return (
    <section id="fighters" className="py-24 bg-muay-black relative">
       {/* Decorative Lines */}
      <div className="absolute top-0 left-1/4 w-[1px] h-full bg-white/5" />
      <div className="absolute top-0 right-1/4 w-[1px] h-full bg-white/5" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
           <SectionHeader title="Our Champions" subtitle="Hall of Fame" />
           <button className="mb-16 md:mb-0 px-6 py-3 border border-muay-bone/20 text-muay-bone font-display uppercase tracking-widest hover:bg-muay-red hover:border-muay-red transition-all duration-300">
             View All Fighters
           </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Saksri Sasiprapa", title: "Lumpinee Champion", img: "https://images.unsplash.com/photo-1544117519-31a4b719223d?q=80&w=1504&auto=format&fit=crop" },
            { name: "Rungravee", title: "Rajadamnern Champion", img: "https://images.unsplash.com/photo-1626248316781-a708eb193f43?q=80&w=1587&auto=format&fit=crop" },
            { name: "Thongchai", title: "World Champion", img: "https://images.unsplash.com/photo-1579737152018-8f5539f4006c?q=80&w=1587&auto=format&fit=crop" }
          ].map((fighter, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group relative h-[500px] overflow-hidden cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-muay-black via-transparent to-transparent z-10 opacity-80" />
              <img 
                src={fighter.img} 
                alt={fighter.name} 
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                <div className="overflow-hidden mb-2">
                  <h3 className="font-display font-bold text-3xl text-white uppercase transform translate-y-0 group-hover:-translate-y-2 transition-transform duration-300">
                    {fighter.name}
                  </h3>
                </div>
                <p className="font-sans text-muay-red font-medium tracking-wide transform opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 delay-75">
                  {fighter.title}
                </p>
              </div>
              
              {/* Corner Accents */}
              <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-muay-red opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-muay-red opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="bg-muay-charcoal relative border-t border-muay-bone/10">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Map Area */}
        <div className="h-[400px] lg:h-auto bg-muay-black relative grayscale hover:grayscale-0 transition-all duration-500">
           {/* Placeholder for Map */}
           <img 
            src="https://images.unsplash.com/photo-1562923696-651253c375b4?q=80&w=2067&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-60"
            alt="Bangkok Map"
           />
           <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
             <div className="bg-muay-red/90 p-4 rounded-none backdrop-blur-sm animate-bounce">
               <MapPin className="text-white" size={32} />
             </div>
           </div>
        </div>

        {/* Info Area */}
        <div className="p-12 lg:p-24 flex flex-col justify-between">
          <div>
            <h2 className="font-display font-bold text-5xl text-muay-bone uppercase mb-12">
              Join The <span className="text-muay-red">Family</span>
            </h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="p-3 bg-muay-black border border-muay-bone/20 group-hover:border-muay-red transition-colors">
                  <MapPin className="text-muay-bone group-hover:text-muay-red" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xl text-muay-bone uppercase mb-2">Location</h4>
                  <p className="font-sans text-muay-dim">
                    Bang Kapi District,<br/>Bangkok 10240, Thailand
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="p-3 bg-muay-black border border-muay-bone/20 group-hover:border-muay-red transition-colors">
                  <Clock className="text-muay-bone group-hover:text-muay-red" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xl text-muay-bone uppercase mb-2">Hours</h4>
                  <p className="font-sans text-muay-dim">
                    Mon - Sat: 07:00 - 19:00<br/>
                    Sunday: Closed
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="p-3 bg-muay-black border border-muay-bone/20 group-hover:border-muay-red transition-colors">
                  <Zap className="text-muay-bone group-hover:text-muay-red" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xl text-muay-bone uppercase mb-2">Contact</h4>
                  <p className="font-sans text-muay-dim">
                    +66 2 123 4567<br/>
                    info@sasiprapagym.com
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-muay-bone/10 flex gap-6">
            <a href="#" className="p-2 bg-muay-black hover:bg-muay-red text-muay-bone hover:text-white transition-all"><Instagram /></a>
            <a href="#" className="p-2 bg-muay-black hover:bg-muay-red text-muay-bone hover:text-white transition-all"><Facebook /></a>
            <a href="#" className="p-2 bg-muay-black hover:bg-muay-red text-muay-bone hover:text-white transition-all"><Youtube /></a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-muay-black py-12 border-t border-muay-bone/10 text-center relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <h1 className="font-display font-bold text-[15vw] leading-none text-muay-charcoal select-none pointer-events-none opacity-50">
          SASIPRAPA
        </h1>
        <div className="flex flex-col md:flex-row justify-between items-center mt-8 text-muay-dim text-sm font-sans uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} Sasiprapa Gym. All Rights Reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-muay-red transition-colors">Privacy</a>
            <a href="#" className="hover:text-muay-red transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const App = () => {
  return (
    <div className="bg-muay-black min-h-screen text-muay-bone selection:bg-muay-red selection:text-white overflow-x-hidden">
      <GrainOverlay />
      <Navbar />
      
      <main>
        <Hero />
        <Marquee />
        <TrainingSection />
        <DualSection />
        <FightersGrid />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

export default App;