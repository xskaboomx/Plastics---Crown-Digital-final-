import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { Menu, X, ChevronRight, Lock, Mail } from 'lucide-react';

// --- Components ---

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const ChatWidget = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://beta.leadconnectorhq.com/loader.js";
    script.setAttribute('data-resources-url', "https://beta.leadconnectorhq.com/chat-widget/loader.js");
    script.setAttribute('data-widget-id', "691d642f20fcaa174b667be5");
    document.body.appendChild(script);

    return () => {
      // Cleanup if necessary, though usually global widgets stay
    };
  }, []);
  return null;
};

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'OR Protocol', path: '/protocol' },
    { name: 'Services', path: '/services' },
    { name: 'Case Studies', path: '/case-studies' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-3">
               <img src="https://storage.googleapis.com/msgsndr/wiSWUvQMLmaMupHanD2w/media/691d6ade06e73850c765cdf8.png" alt="Crown Digital" className="h-12 w-auto" />
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium tracking-widest uppercase hover:text-gold-500 transition-colors duration-300 ${isActive(link.path) ? 'text-gold-500' : 'text-gray-300'}`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/booking" className="px-6 py-2 bg-white text-black font-semibold uppercase tracking-wider text-xs hover:bg-gold-500 hover:text-black transition-all duration-300">
              Strategy Call
            </Link>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-gold-500 transition-colors">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black border-b border-gold-500/20 absolute w-full">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 text-base font-medium text-gray-300 hover:text-gold-500 border-b border-white/5 uppercase tracking-widest"
              >
                {link.name}
              </Link>
            ))}
             <Link
                to="/booking"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 text-base font-bold text-gold-500 uppercase tracking-widest"
              >
                Book Strategy Call
              </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <img src="https://storage.googleapis.com/msgsndr/wiSWUvQMLmaMupHanD2w/media/691d6ade06e73850c765cdf8.png" alt="Crown Digital" className="h-10 w-auto mb-6 opacity-80" />
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              The Surgical Case Flow Engine. Empowering elite plastic surgery practices with operational intelligence and engineered patient flow systems.
            </p>
          </div>
          <div>
            <h4 className="text-gold-500 font-serif text-lg mb-6">Navigation</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/protocol" className="hover:text-white transition-colors">OR Flow Protocol™</Link></li>
              <li><Link to="/case-studies" className="hover:text-white transition-colors">Case Studies</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/booking" className="hover:text-white transition-colors">Strategy Call</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-gold-500 font-serif text-lg mb-6">Client Access</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-gold-600" />
                <a href="mailto:support@gocrowndigital.com" className="hover:text-white transition-colors">Contact Support</a>
              </li>
              <li className="flex items-center gap-2">
                <Lock size={14} className="text-gold-600" />
                <a href="https://login.crowndigital.ai" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Client Portal Login</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs text-gray-500 uppercase tracking-widest">© {new Date().getFullYear()} Crown Digital. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
             <span className="text-xs text-gray-600">SLC • NYC • MIA • LA</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const Section = ({ children, className = "", id = "" }: { children: React.ReactNode, className?: string, id?: string }) => (
  <section id={id} className={`py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden ${className}`}>
    <div className="max-w-7xl mx-auto relative z-10">
      {children}
    </div>
  </section>
);

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => {
  const [isVisible, setIsVisible] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={`transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      {children}
    </div>
  );
};

// --- Pages ---

const HomePage = () => {
  return (
    <>
      {/* Hero */}
      <div className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://storage.googleapis.com/msgsndr/wiSWUvQMLmaMupHanD2w/media/691d71ee1a355d2807780a77.png" 
            alt="Surgical OR" 
            className="w-full h-full object-cover opacity-40 scale-105 animate-[pulse_10s_ease-in-out_infinite]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        </div>
        
        <div className="relative z-10 text-center max-w-4xl px-6">
          <FadeIn>
            <p className="text-gold-500 tracking-[0.3em] uppercase text-sm font-bold mb-6">The Surgical Case Flow Engine</p>
            <h1 className="text-5xl md:text-7xl font-serif text-white mb-8 leading-tight">
              Precision Systems for <br /> <span className="italic text-gray-300">Predictable Volume.</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed">
              Empowering elite plastic surgery practices with operational intelligence. No gimmicks. No generic leads. Just engineered patient flow.
            </p>
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
              <Link to="/booking" className="px-8 py-4 bg-gold-600 text-black font-bold uppercase tracking-widest hover:bg-white transition-all duration-300 min-w-[240px]">
                Book Strategy Call
              </Link>
              <Link to="/protocol" className="px-8 py-4 border border-white/30 text-white uppercase tracking-widest hover:border-gold-500 hover:text-gold-500 transition-all duration-300 min-w-[240px]">
                Explore Protocol
              </Link>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Positioning Statement */}
      <Section className="bg-charcoal border-b border-white/5">
        <FadeIn>
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">We are not a marketing agency.</h2>
              <div className="w-24 h-1 bg-gold-500 mb-8"></div>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                Crown Digital designs and installs complete patient-flow architectures that generate predictable booked surgical consultations.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                We solve the #1 bottleneck in plastic surgery: <span className="text-white font-medium">Infrastructure.</span> Most practices leak revenue between inquiry and booking. We fix every operational gap.
              </p>
            </div>
            <div className="relative">
               <img 
                src="https://storage.googleapis.com/msgsndr/wiSWUvQMLmaMupHanD2w/media/691d7344033eaf68492901ca.png" 
                alt="Surgical Planning" 
                className="rounded-sm shadow-2xl border border-white/10 opacity-80 hover:opacity-100 transition-opacity duration-500"
              />
              <div className="absolute -bottom-6 -left-6 w-48 h-48 border border-gold-500/30 -z-10 hidden md:block"></div>
            </div>
          </div>
        </FadeIn>
      </Section>

      {/* The Protocol Teaser */}
      <Section className="bg-black">
        <div className="text-center mb-20">
          <FadeIn>
            <h2 className="text-4xl font-serif text-white mb-4">The OR Flow Profit Protocol™</h2>
            <p className="text-gray-500 tracking-widest uppercase text-sm">Revenue Architecture for the OR</p>
          </FadeIn>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { title: "Demand Precision", desc: "High-intent surgical demand capture." },
            { title: "Financial Fit Intake", desc: "AI-powered financial pre-qualification." },
            { title: "Fast-5 Booking", desc: "Sub-5-minute speed-to-lead booking." },
            { title: "Surgical Revenue Map", desc: "End-to-end revenue attribution." }
          ].map((item, idx) => (
            <FadeIn key={idx} delay={idx * 100}>
              <div className="p-8 border border-white/10 hover:border-gold-500/50 transition-colors duration-500 h-full bg-gradient-to-br from-neutral-900 to-black group">
                <div className="text-gold-500 text-5xl font-serif mb-6 opacity-50 group-hover:opacity-100 transition-opacity">0{idx + 1}</div>
                <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <Link to="/protocol" className="inline-flex items-center text-gold-500 hover:text-white uppercase tracking-widest text-sm font-bold transition-colors group">
            View Full Protocol <ChevronRight className="ml-2 group-hover:translate-x-2 transition-transform" size={16} />
          </Link>
        </div>
      </Section>

      {/* Problem/Solution */}
      <Section className="bg-bordeaux/10">
        <div className="grid md:grid-cols-2 gap-12">
          <FadeIn>
            <div className="bg-neutral-900/50 p-10 border border-red-900/20 h-full">
              <h3 className="text-2xl font-serif text-white mb-6">The Old Way</h3>
              <ul className="space-y-4">
                {['Unstructured intake', 'Chase cold inquiries', 'Guesswork scheduling', 'Leaking revenue'].map((item, i) => (
                  <li key={i} className="flex items-center text-gray-400">
                    <span className="w-2 h-2 bg-red-900 rounded-full mr-4"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
          <FadeIn delay={200}>
            <div className="bg-gold-900/10 p-10 border border-gold-500/20 h-full">
              <h3 className="text-2xl font-serif text-gold-500 mb-6">The Crown Way</h3>
              <ul className="space-y-4">
                {['Demand Precision Engine™', 'Financial Fit Intake™', 'Surgical Revenue Map™', 'Predictable Volume'].map((item, i) => (
                  <li key={i} className="flex items-center text-white">
                    <span className="w-2 h-2 bg-gold-500 rounded-full mr-4"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* CTA */}
      <Section className="bg-black text-center py-32">
        <FadeIn>
          <h2 className="text-4xl md:text-6xl font-serif text-white mb-8">Ready for Precision?</h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-12 text-lg">
            Stop relying on luck. Start engineering your surgical volume with data-backed infrastructure.
          </p>
          <Link to="/booking" className="px-10 py-5 bg-gold-600 text-black font-bold uppercase tracking-widest hover:bg-white transition-all duration-300 inline-block">
            Book Strategy Call
          </Link>
        </FadeIn>
      </Section>
    </>
  );
};

const AboutPage = () => {
  return (
    <>
      <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://storage.googleapis.com/msgsndr/wiSWUvQMLmaMupHanD2w/media/691d77421a355db8ae78b2cb.png" alt="About Crown Digital" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black" />
        </div>
        <div className="relative z-10 text-center max-w-3xl px-4">
           <h1 className="text-5xl font-serif text-white mb-6">Operational Excellence</h1>
           <p className="text-gold-500 uppercase tracking-widest text-sm">Systems Over Hype</p>
        </div>
      </div>

      <Section>
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <h2 className="text-3xl font-serif text-white mb-6">Infrastructure First.</h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              Crown Digital is a surgical operations systems provider, not a marketing agency. We design and install complete patient-flow architectures that generate predictable booked surgical consultations — without SEO retainers, gimmicky discounts, or low-quality "leads."
            </p>
            <p className="text-gray-400 leading-relaxed">
              We believe that most practices don't have a visibility problem—they have an infrastructure problem. We fix that foundation.
            </p>
          </FadeIn>
          <FadeIn delay={200}>
             <img src="https://storage.googleapis.com/msgsndr/wiSWUvQMLmaMupHanD2w/media/691d7344033eaf68492901ca.png" alt="Team Analysis" className="border border-white/10 shadow-2xl" />
          </FadeIn>
        </div>
      </Section>

      <Section className="bg-neutral-900/30">
        <div className="text-center max-w-3xl mx-auto">
           <h2 className="text-3xl font-serif text-white mb-12">Our Core Principles</h2>
           <div className="grid md:grid-cols-3 gap-8">
             {[
               { title: "Predictability", text: "Systems that perform consistently, regardless of the season." },
               { title: "Precision", text: "Targeting only high-intent, financially qualified patients." },
               { title: "Clarity", text: "Dashboards that show exactly where revenue comes from." }
             ].map((p, i) => (
               <div key={i} className="p-6 border border-white/5 bg-black">
                 <h3 className="text-gold-500 font-serif text-xl mb-4">{p.title}</h3>
                 <p className="text-gray-500 text-sm">{p.text}</p>
               </div>
             ))}
           </div>
        </div>
      </Section>
    </>
  );
};

const ProtocolPage = () => {
  const pillars = [
    {
      title: "Pillar 1: The Demand Precision Engine™",
      desc: "Platform-approved surgical demand campaigns designed for high-intent patients actively researching major elective procedures. Not generic leads—patients with real surgical intent.",
      img: "https://storage.googleapis.com/msgsndr/wiSWUvQMLmaMupHanD2w/media/691d6f17033eaf2bfd28916d.png"
    },
    {
      title: "Pillar 2: The Financial Fit Intake™",
      desc: "AI-powered intake and pre-qualification that screens financial readiness, payment intent, procedure specificity, timeline, motivation, and expectations before the team spends time on the consult.",
      img: "https://storage.googleapis.com/msgsndr/wiSWUvQMLmaMupHanD2w/media/691d6f17df04e42cf61340a9.png"
    },
    {
      title: "Pillar 3: The Fast-5 Booking Terminal™",
      desc: "2–5 minute speed-to-lead using a hybrid AI + human follow-up layer. It bypasses traditional front-desk bottlenecks and maximizes consult bookings without overwhelming staff.",
      img: "https://storage.googleapis.com/msgsndr/wiSWUvQMLmaMupHanD2w/media/691d6f171a355d65da77c2ec.png"
    },
    {
      title: "Pillar 4: The Surgical Revenue Map™",
      desc: "End-to-end revenue attribution: ad → inquiry → consult → surgery → collected revenue → OR utilization forecasting. Clear dashboards instead of guesswork.",
      img: "https://storage.googleapis.com/msgsndr/wiSWUvQMLmaMupHanD2w/media/691d6f17033eaf78bd28916c.png"
    }
  ];

  return (
    <>
      <div className="pt-32 pb-16 text-center px-4">
        <h1 className="text-5xl md:text-6xl font-serif text-white mb-6">The OR Flow Profit Protocol™</h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Revenue architecture for the modern surgical practice. From inquiry to OR, every step engineered for conversion.
        </p>
      </div>

      <div className="space-y-0">
        {pillars.map((pillar, index) => (
          <Section key={index} className={`py-24 ${index % 2 === 0 ? 'bg-black' : 'bg-charcoal'}`}>
            <div className={`flex flex-col md:flex-row gap-16 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
               <div className="flex-1">
                 <FadeIn>
                   <img src={pillar.img} alt={pillar.title} className="w-full rounded-lg shadow-2xl border border-white/10 hover:border-gold-500/30 transition-all duration-500" />
                 </FadeIn>
               </div>
               <div className="flex-1">
                 <FadeIn delay={200}>
                   <h2 className="text-3xl font-serif text-white mb-6">{pillar.title}</h2>
                   <div className="w-16 h-1 bg-gold-500 mb-6"></div>
                   <p className="text-gray-300 leading-loose text-lg">
                     {pillar.desc}
                   </p>
                 </FadeIn>
               </div>
            </div>
          </Section>
        ))}
      </div>
      
      <Section className="text-center py-24">
        <h3 className="text-2xl font-serif text-white mb-8">Transform Your Patient Flow</h3>
        <Link to="/booking" className="px-8 py-4 border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-black transition-all duration-300 uppercase tracking-widest font-bold">
          Implement The Protocol
        </Link>
      </Section>
    </>
  );
};

const ServicesPage = () => {
  const services = [
    "Patient Flow System Engineering",
    "Finance-Qualified Consult Booking Infrastructure",
    "AI/Human Hybrid Intake Systems",
    "Surgical Consult Nurturing & Conversion Automation",
    "OR Utilization Optimization",
    "Full Attribution Dashboards",
    "Front-Desk Automation & Overflow AI Receptionist",
    "High-Intent Multi-Channel Demand Capture"
  ];

  return (
    <>
      <div className="pt-32 pb-16 text-center px-4 bg-black">
        <h1 className="text-5xl font-serif text-white mb-4">Services</h1>
        <p className="text-gold-500 tracking-widest uppercase">Operational Intelligence</p>
      </div>

      <Section className="bg-charcoal">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <FadeIn key={idx} delay={idx * 50}>
              <div className="p-8 bg-neutral-900 border border-white/5 hover:border-gold-500/40 hover:-translate-y-2 transition-all duration-300 h-full flex flex-col justify-center">
                <div className="w-10 h-1 bg-gold-600 mb-6"></div>
                <h3 className="text-xl font-serif text-white leading-tight">{service}</h3>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>
      
      <Section>
        <div className="relative rounded-xl overflow-hidden h-[400px]">
           <img src="https://storage.googleapis.com/msgsndr/wiSWUvQMLmaMupHanD2w/media/691d73f9df04e4733f13c7d1.png" alt="Analytics" className="absolute inset-0 w-full h-full object-cover" />
           <div className="absolute inset-0 bg-black/70 flex items-center justify-center text-center p-8">
             <div>
               <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">Data Over Opinions</h2>
               <p className="text-gray-300 max-w-xl mx-auto mb-8">We don't guess. We engineer outcomes based on real-time data.</p>
               <Link to="/booking" className="text-gold-500 border-b border-gold-500 hover:text-white hover:border-white transition-all pb-1 uppercase tracking-widest text-sm">
                 Get Your Audit
               </Link>
             </div>
           </div>
        </div>
      </Section>
    </>
  );
};

const CaseStudiesPage = () => {
  return (
    <>
      <div className="pt-32 pb-16 text-center px-4">
        <h1 className="text-5xl font-serif text-white mb-6">Case Studies</h1>
        <p className="text-gray-400 text-lg">Real practices. Real operational shifts.</p>
      </div>

      <Section>
        <div className="bg-neutral-900/50 border border-white/10 p-8 md:p-12 max-w-4xl mx-auto">
          <div className="flex flex-wrap gap-4 mb-8 text-xs tracking-widest uppercase text-gold-500">
            <span className="border border-gold-500/30 px-3 py-1 rounded">2 Surgeons</span>
            <span className="border border-gold-500/30 px-3 py-1 rounded">MMO / Lipo / Facelift</span>
            <span className="border border-gold-500/30 px-3 py-1 rounded">OR Flow Protocol™</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-8 leading-tight">
            From Inquiry Chaos to OR Clarity for a Multi-Surgeon Practice
          </h2>

          <div className="space-y-12">
            <div>
              <h3 className="text-gold-500 font-bold uppercase tracking-widest text-sm mb-4">The Situation</h3>
              <p className="text-gray-400 leading-relaxed">
                Before working with Crown Digital, the practice already had a strong reputation and steady demand. Their challenge wasn’t awareness — it was the gap between inquiries and booked surgeries. Multiple channels fed into the practice, but there was no unified patient-flow system, no consistent follow-up process, and limited visibility from consults to OR utilization.
              </p>
            </div>

            <div>
              <h3 className="text-gold-500 font-bold uppercase tracking-widest text-sm mb-4">Key Bottlenecks</h3>
              <ul className="grid md:grid-cols-2 gap-4 text-gray-400">
                <li className="flex gap-3"><span className="text-red-900">✕</span> Unstructured intake</li>
                <li className="flex gap-3"><span className="text-red-900">✕</span> Slow follow-up</li>
                <li className="flex gap-3"><span className="text-red-900">✕</span> No channel visibility</li>
                <li className="flex gap-3"><span className="text-red-900">✕</span> Limited conversion data</li>
              </ul>
            </div>

            <div>
              <h3 className="text-gold-500 font-bold uppercase tracking-widest text-sm mb-4">The Operational Shift</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-black p-6 border-l-2 border-gold-500">
                  <p className="text-white italic mb-4">"The biggest shift was moving from anecdotal ‘we’re busy’ conversations to actual data."</p>
                  <p className="text-gray-500 text-sm">- Practice Owner, Beverly Hills, CA</p>
                </div>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex gap-3"><span className="text-gold-500">✓</span> Staff no longer chase cold leads</li>
                  <li className="flex gap-3"><span className="text-gold-500">✓</span> Consult slots filled with qualified patients</li>
                  <li className="flex gap-3"><span className="text-gold-500">✓</span> Real-time breakdown visibility</li>
                  <li className="flex gap-3"><span className="text-gold-500">✓</span> Data-driven scheduling</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
};

const ReviewsPage = () => {
  const reviews = [
    {
      quote: "We didn’t need more noise. We needed a system. It feels less like a campaign and more like an operating framework for the practice.",
      author: "Double-board-certified Plastic Surgeon",
      loc: "Dallas, TX"
    },
    {
      quote: "The biggest shift was moving from anecdotal ‘we’re busy’ conversations to actual data about where patients were dropping off.",
      author: "Practice Owner",
      loc: "Beverly Hills, CA"
    },
    {
      quote: "Our front desk was overwhelmed. With Crown Digital’s system in place, new inquiries are handled consistently and our team can actually stay ahead.",
      author: "Practice Manager",
      loc: "Miami, FL"
    },
    {
      quote: "This is different. It’s not about leads — it’s about designing the path from inquiry to surgery so it actually works.",
      author: "Plastic Surgeon",
      loc: "Chicago, IL"
    },
     {
      quote: "We finally have dashboards that our leadership team actually uses. I can see how many consults came from each channel.",
      author: "COO, Multi-location Practice",
      loc: "New York, NY"
    },
     {
      quote: "Crown Digital helped us protect our team’s time. We now have fewer, but far better, consults.",
      author: "Practice Administrator",
      loc: "Scottsdale, AZ"
    }
  ];

  return (
    <>
      <div className="pt-32 pb-16 text-center px-4">
        <h1 className="text-5xl font-serif text-white mb-6">Surgeon Reviews</h1>
        <p className="text-gold-500 uppercase tracking-widest">5.0 / 5 Average Rating</p>
      </div>

      <Section className="bg-charcoal">
        <div className="max-w-5xl mx-auto mb-24">
          <h2 className="text-2xl font-serif text-white mb-8 text-center">Client Testimonial</h2>
           <div className="relative w-full max-w-[900px] mx-auto rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black">
             <video
                controls
                className="w-full"
                poster="https://storage.googleapis.com/msgsndr/wiSWUvQMLmaMupHanD2w/media/691d78acdf04e4feae145b3b.png"
              >
                <source src="https://storage.googleapis.com/msgsndr/wiSWUvQMLmaMupHanD2w/media/691da10188e1e69125807091.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
           </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <FadeIn key={i} delay={i * 100}>
              <div className="p-8 bg-black border border-white/5 relative">
                <div className="text-gold-500 text-4xl font-serif absolute top-4 left-4 opacity-30">"</div>
                <p className="text-gray-300 italic mb-6 relative z-10 pt-4 leading-relaxed">
                  {r.quote}
                </p>
                <div className="border-t border-white/10 pt-4">
                  <p className="text-white font-medium text-sm">{r.author}</p>
                  <p className="text-gold-600 text-xs uppercase tracking-wider mt-1">{r.loc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>
    </>
  );
};

const ContactPage = () => {
  return (
    <div className="pt-32 pb-16 min-h-screen flex flex-col justify-center">
      <Section>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <h1 className="text-5xl font-serif text-white mb-8">Get in Touch</h1>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Whether you are interested in the protocol or need support for your existing system, our team is ready to assist.
            </p>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-gold-500/20 p-3 rounded-full text-gold-500">
                  <Mail size={20} />
                </div>
                <div>
                  <h3 className="text-white font-bold">Email Support</h3>
                  <a href="mailto:support@gocrowndigital.com" className="text-gray-400 hover:text-gold-500 transition-colors">support@gocrowndigital.com</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-gold-500/20 p-3 rounded-full text-gold-500">
                  <Lock size={20} />
                </div>
                <div>
                  <h3 className="text-white font-bold">Client Portal</h3>
                  <a href="https://login.crowndigital.ai" className="text-gray-400 hover:text-gold-500 transition-colors">Login to Dashboard</a>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-neutral-900 p-8 border border-white/10">
            <h3 className="text-xl font-serif text-white mb-6">New Inquiries</h3>
            <p className="text-gray-400 mb-6 text-sm">
              For plastic surgeons looking to implement the OR Flow Protocol™, we recommend booking a strategy call directly.
            </p>
            <Link to="/booking" className="block w-full py-4 bg-gold-600 text-black text-center font-bold uppercase tracking-widest hover:bg-white transition-all">
              Book Strategy Call
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
};

const BookingPage = () => {
  useEffect(() => {
     const script = document.createElement("script");
     script.src = "https://link.msgsndr.com/js/form_embed.js";
     script.async = true;
     document.body.appendChild(script);
  }, []);

  return (
    <div className="pt-32 min-h-screen bg-black">
      <div className="text-center px-4 mb-12">
        <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">Private Strategy Session</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Reserve a time to discuss your practice's patient flow bottlenecks and see if the OR Flow Protocol™ is a fit.
        </p>
      </div>
      <div className="max-w-5xl mx-auto bg-white rounded-lg overflow-hidden mb-24">
        <iframe 
          src="https://api.leadconnectorhq.com/widget/booking/jPOEjAL8gIM1UcKpcH2Z" 
          style={{ width: '100%', border: 'none', overflow: 'hidden', minHeight: '700px' }} 
          id="xV1z8mvZe4wzcEBtpVg3_1763533526070"
          title="Booking Calendar"
        ></iframe>
      </div>
    </div>
  );
};

// --- Main Layout ---

const App = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-black text-gray-200 font-sans selection:bg-gold-500 selection:text-black">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/protocol" element={<ProtocolPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/case-studies" element={<CaseStudiesPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/booking" element={<BookingPage />} />
          </Routes>
        </main>
        <Footer />
        <ChatWidget />
      </div>
    </HashRouter>
  );
};

export default App;