import React, { useEffect, useState, useRef } from 'react';
import { AuditForm } from './components/AuditForm';
import { SectionWrapper } from './components/SectionWrapper';
import { ShieldCheck, MapPin, Search, TrendingUp, AlertTriangle, BarChart3, ChevronRight, ChevronLeft, Zap, CheckCircle } from './components/Icons';

const testimonials = [
  {
    name: "Mike T.",
    role: "Owner, North Texas Performance",
    image: "https://i.pravatar.cc/150?u=mike",
    quote: "Before Boosted Lab, we were spending $4k/month on ads with zero tracking. Now 70% of our dyno tuning appointments come from organic Google search."
  },
  {
    name: "Sarah Jenkins",
    role: "GM, Dallas Luxury Imports",
    image: "https://i.pravatar.cc/150?u=sarah",
    quote: "They speak our language. No buzzwords, just results. Our VDP traffic for high-end inventory is up 300% year-over-year since switching."
  },
  {
    name: "Carlos Rodriguez",
    role: "Director, Fort Worth Auto Spa",
    image: "https://i.pravatar.cc/150?u=carlos",
    quote: "Finally an agency that understands the difference between a ceramic coating and a wax. The leads are actually qualified."
  },
  {
    name: "David Chen",
    role: "Owner, DFW Euro Repair",
    image: "https://i.pravatar.cc/150?u=david",
    quote: "We dominate the local pack for 'BMW Repair Dallas' now. The ROI on the initial audit alone was worth it. Highly recommended."
  },
  {
    name: "Amanda Lewis",
    role: "Marketing, Texas Truck Center",
    image: "https://i.pravatar.cc/150?u=amanda",
    quote: "Boosted Lab helped us clear out our aged inventory by targeting specific long-tail buyer keywords. Incredible work."
  }
];

const App: React.FC = () => {
  const [showFloatingCTA, setShowFloatingCTA] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [hasShownModal, setHasShownModal] = useState(false);
  const [problemVisible, setProblemVisible] = useState(false);
  
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const problemRef = useRef<HTMLDivElement>(null);

  // Smooth scroll handler
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -400, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 400, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      // Toggle Floating CTA visibility
      if (window.scrollY > 600) {
        setShowFloatingCTA(true);
      } else {
        setShowFloatingCTA(false);
      }
    };

    // Exit Intent Logic
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShownModal) {
        setShowExitModal(true);
        setHasShownModal(true);
      }
    };

    // Intersection Observer for Problem Section
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setProblemVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });

    if (problemRef.current) {
      observer.observe(problemRef.current);
    }

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mouseleave', handleMouseLeave);
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleMouseLeave);
      observer.disconnect();
    };
  }, [hasShownModal]);

  return (
    <div className="min-h-screen bg-brand-black text-slate-100 font-sans selection:bg-boosted-red selection:text-white">
      
      {/* --- HEADER --- */}
      <header className="fixed top-0 w-full z-50 bg-brand-black/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="https://boostedlab.com" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-boosted-red transform -skew-x-12 rounded-sm group-hover:scale-105 transition"></div>
            <span className="text-2xl font-display font-bold tracking-tighter uppercase text-white">Boosted<span className="text-boosted-red">Lab</span></span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wide text-slate-300">
            <a href="#problems" onClick={(e) => scrollToSection(e, 'problems')} className="hover:text-white transition">The Problem</a>
            <a href="#solution" onClick={(e) => scrollToSection(e, 'solution')} className="hover:text-white transition">Our Expertise</a>
            <a href="#results" onClick={(e) => scrollToSection(e, 'results')} className="hover:text-white transition">Results</a>
          </nav>
          <a href="#audit" onClick={(e) => scrollToSection(e, 'audit')} className="bg-white text-boosted-dark hover:bg-slate-200 px-5 py-2 rounded font-bold text-sm uppercase tracking-wide transition hidden sm:block">
            Get Free Audit
          </a>
        </div>
      </header>

      <main className="pt-20">
        
        {/* --- HERO SECTION (BLACK) --- */}
        <SectionWrapper className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-brand-black">
          {/* Background Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center relative z-10">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-xs font-bold uppercase tracking-widest text-boosted-red">
                <MapPin className="w-3 h-3" />
                <span>Serving Dallas / Fort Worth</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.1] tracking-tight text-white">
                Dominate the <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-boosted-red to-orange-500">DFW Auto Market</span>
              </h1>
              
              <h2 className="text-xl md:text-2xl text-slate-400 font-light max-w-xl">
                Your competitors are stealing your traffic. Get a <span className="text-white font-medium">Free Deep-Dive SEO Audit</span> to see exactly how to beat them.
              </h2>

              <div className="flex flex-wrap gap-4 text-sm font-semibold text-slate-500">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>Google Partner</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-emerald-500" />
                  <span>DFW Local Agency</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                  <span>Auto Specialist</span>
                </div>
              </div>
            </div>

            <div id="audit" className="w-full max-w-md mx-auto lg:mr-0 scroll-mt-28">
               <AuditForm />
            </div>
          </div>
        </SectionWrapper>

        {/* --- PROBLEM SECTION (WHITE) --- */}
        <SectionWrapper id="problems" className="bg-brand-white text-brand-black border-y border-slate-200 scroll-mt-20">
          <div ref={problemRef} className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-brand-black">
              Stop Burning Budget on <span className="text-boosted-red relative">"Generalist"<span className="absolute bottom-0 left-0 w-full h-1 bg-boosted-red/30"></span></span> Agencies
            </h2>
            <p className="text-lg text-slate-600">
              Most agencies treat a performance shop like a bakery. They don't know the difference between a Stage 2 tune and a timing belt.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div 
              className={`bg-white p-8 rounded-xl border border-slate-200 hover:border-boosted-red transition-all duration-500 group shadow-lg hover:shadow-[0_10px_40px_-15px_rgba(239,35,60,0.3)] hover:-translate-y-2 ${problemVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: '0ms' }}
            >
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 border border-slate-100 group-hover:scale-110 group-hover:bg-boosted-red/10 transition shadow-sm">
                <Search className="w-8 h-8 text-slate-400 group-hover:text-boosted-red transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-brand-black">Weak Local Pack Presence</h3>
              <p className="text-slate-600 leading-relaxed">
                If you aren't in the top 3 on Google Maps for "Auto Repair [City]" or "Used Trucks [City]", you simply don't exist to 60% of mobile searchers.
              </p>
            </div>

            <div 
              className={`bg-white p-8 rounded-xl border border-slate-200 hover:border-boosted-red transition-all duration-500 group shadow-lg hover:shadow-[0_10px_40px_-15px_rgba(239,35,60,0.3)] hover:-translate-y-2 ${problemVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: '150ms' }}
            >
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 border border-slate-100 group-hover:scale-110 group-hover:bg-boosted-red/10 transition shadow-sm">
                <BarChart3 className="w-8 h-8 text-slate-400 group-hover:text-boosted-red transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-brand-black">Insane CPC Costs</h3>
              <p className="text-slate-600 leading-relaxed">
                Generic keyword bidding drives your PPC costs through the roof. We target high-intent, long-tail automotive terms that actually convert.
              </p>
            </div>

            <div 
              className={`bg-white p-8 rounded-xl border border-slate-200 hover:border-boosted-red transition-all duration-500 group shadow-lg hover:shadow-[0_10px_40px_-15px_rgba(239,35,60,0.3)] hover:-translate-y-2 ${problemVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: '300ms' }}
            >
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 border border-slate-100 group-hover:scale-110 group-hover:bg-boosted-red/10 transition shadow-sm">
                <AlertTriangle className="w-8 h-8 text-slate-400 group-hover:text-boosted-red transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-brand-black">The "VDP" Disconnect</h3>
              <p className="text-slate-600 leading-relaxed">
                Generalists send traffic to your home page. We drive traffic directly to Vehicle Detail Pages (VDPs) or Service Booking forms.
              </p>
            </div>
          </div>
        </SectionWrapper>

        {/* --- SOLUTION SECTION (BLACK) --- */}
        <SectionWrapper id="solution" className="bg-brand-black scroll-mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="absolute -inset-4 bg-boosted-red/20 blur-xl rounded-full"></div>
              <img 
                src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=2000&auto=format&fit=crop" 
                alt="Mechanic working on high performance engine in a shop" 
                className="relative rounded-lg shadow-2xl border border-slate-700 grayscale hover:grayscale-0 transition duration-700"
              />
              <div className="absolute bottom-6 right-6 bg-slate-900/90 backdrop-blur border border-slate-700 p-4 rounded-lg shadow-xl max-w-xs">
                <div className="text-3xl font-bold text-white mb-1">+240%</div>
                <div className="text-sm text-slate-400">Average organic traffic increase for DFW shops in Year 1.</div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2 space-y-6">
              <div className="text-boosted-red font-bold uppercase tracking-widest text-sm">Why Boosted Lab?</div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white leading-tight">
                We Speak Horsepower <br/> <span className="text-slate-500">&</span> HTML.
              </h2>
              <div className="space-y-4 text-lg text-slate-300">
                <p>
                  At Boosted Lab, we aren't just web developers; we are car enthusiasts. We understand the difference between a simple oil change customer and a high-ticket engine rebuild lead.
                </p>
                <p>
                  Our entire strategy is built around the <strong>DFW automotive ecosystem</strong>. We know the local competitors, the seasonality of the Texas market, and exactly what your customers are typing into Google when their check engine light comes on.
                </p>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {[
                  "DFW Specific Keyword Strategy",
                  "Automotive Schema Implementation",
                  "GMB/Map Pack Optimization",
                  "Review Generation Systems"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-white font-medium">
                    <ChevronRight className="w-4 h-4 text-boosted-red" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SectionWrapper>

        {/* --- SOCIAL PROOF (WHITE) --- */}
        <div id="results" className="py-24 bg-brand-white border-y border-slate-200 scroll-mt-20 relative group/carousel">
          <div className="text-center mb-16 px-6">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-brand-black">
              Results Speak for Themselves
            </h2>
            <p className="text-slate-500 uppercase tracking-widest font-semibold text-sm">
              Proven in the DFW Metroplex
            </p>
          </div>

          <div className="max-w-7xl mx-auto px-6 relative">
            
            {/* Left Button */}
            <button 
              onClick={scrollLeft}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-white hover:bg-boosted-red hover:text-white text-slate-800 p-3 rounded-full shadow-lg border border-slate-200 transition-all transform hover:scale-110 md:-left-4"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Right Button */}
            <button 
              onClick={scrollRight}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-white hover:bg-boosted-red hover:text-white text-slate-800 p-3 rounded-full shadow-lg border border-slate-200 transition-all transform hover:scale-110 md:-right-4"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Carousel Container */}
            <div 
              ref={scrollContainerRef}
              className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scroll-smooth"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              <style>{`
                div::-webkit-scrollbar {
                  display: none;
                }
              `}</style>
              
              {testimonials.map((t, idx) => (
                <div 
                  key={idx} 
                  className="w-[85vw] md:w-[28rem] flex-shrink-0 snap-center bg-white p-8 rounded-2xl border border-slate-200 relative group transition-all duration-300 hover:border-boosted-red/50 hover:shadow-xl flex flex-col justify-between shadow-sm"
                >
                  <div className="absolute top-6 right-6 opacity-20 group-hover:opacity-40 transition-opacity">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" className="text-slate-300"><path d="M14.017 21L14.017 18C14.017 16.8954 13.1216 16 12.017 16H9.01699L18.017 0L14.017 11H19.017L9.01699 21H14.017Z" /></svg>
                  </div>
                  
                  <blockquote className="relative z-10 text-slate-600 leading-relaxed mb-6 text-lg italic">
                    "{t.quote}"
                  </blockquote>
                  
                  <div className="flex items-center gap-4 border-t border-slate-100 pt-6">
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-slate-200 group-hover:border-boosted-red transition-colors">
                      <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="text-brand-black font-bold">{t.name}</div>
                      <div className="text-boosted-red text-xs font-semibold uppercase tracking-wide">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- FINAL CTA (BLACK) --- */}
        <SectionWrapper className="text-center py-24 md:py-32 bg-brand-black">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">
            Ready to Shift Gears?
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10">
            Stop letting your competitors take your customers. Get your free, no-obligation SEO audit and see the roadmap to revenue.
          </p>
          <a 
            href="#audit" 
            onClick={(e) => scrollToSection(e, 'audit')}
            className="inline-flex items-center gap-2 bg-boosted-red hover:bg-red-700 text-white font-bold text-lg py-4 px-10 rounded-lg uppercase tracking-wider transition-all transform hover:-translate-y-1 shadow-[0_10px_40px_-10px_rgba(239,35,60,0.5)]"
          >
            Claim My Free Audit <ChevronRight className="w-5 h-5" />
          </a>
        </SectionWrapper>

      </main>

      {/* --- FOOTER (BLACK) --- */}
      <footer className="bg-black border-t border-slate-900 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <a href="https://boostedlab.com" className="flex items-center gap-2 group">
            <div className="w-6 h-6 bg-slate-800 transform -skew-x-12 rounded-sm group-hover:bg-slate-700 transition"></div>
            <span className="text-xl font-display font-bold uppercase text-slate-500 group-hover:text-slate-400 transition">Boosted<span className="text-slate-700 group-hover:text-slate-600 transition">Lab</span></span>
          </a>
          <div className="text-slate-600 text-sm">
            &copy; {new Date().getFullYear()} Boosted Lab. Made in Texas.
          </div>
        </div>
      </footer>

      {/* --- FLOATING CTA --- */}
      <div className={`fixed bottom-6 right-6 z-40 transition-all duration-500 transform ${showFloatingCTA ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
        <button 
          onClick={(e) => {
            const el = document.getElementById('audit');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="bg-boosted-red hover:bg-red-700 text-white font-bold py-3 px-6 rounded-full shadow-2xl flex items-center gap-2 animate-bounce-subtle"
        >
          <Zap className="w-5 h-5 fill-current" />
          Get Free Audit
        </button>
      </div>

      {/* --- EXIT INTENT POPUP --- */}
      {showExitModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowExitModal(false)}></div>
          <div className="bg-slate-900 border border-slate-700 p-8 rounded-2xl max-w-lg w-full relative z-10 animate-fade-in-up shadow-[0_0_50px_rgba(239,35,60,0.2)]">
            <button 
              onClick={() => setShowExitModal(false)}
              className="absolute top-4 right-4 text-slate-500 hover:text-white"
            >
              ✕
            </button>
            <div className="text-center">
              <div className="w-16 h-16 bg-boosted-red/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-8 h-8 text-boosted-red" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Wait! Don't Leave Money on the Table.</h3>
              <p className="text-slate-300 mb-6">
                Your competitors in DFW are actively optimizing their sites right now. Get your <strong>Free Competitor Analysis</strong> before you go. It takes 30 seconds.
              </p>
              <button 
                onClick={() => {
                  setShowExitModal(false);
                  const el = document.getElementById('audit');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full bg-white text-boosted-dark font-bold py-3 px-6 rounded-lg hover:bg-slate-200 transition"
              >
                Get My Free Analysis
              </button>
              <button 
                onClick={() => setShowExitModal(false)}
                className="mt-4 text-sm text-slate-500 hover:text-slate-300 underline"
              >
                No thanks, I'll keep losing traffic.
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;