import React, { useEffect, useRef, useState, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  Scissors,
  Menu,
  X,
  ChevronRight,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Star,
  ArrowRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { LocationMap } from '@/components/ui/location-map';
import veredelungImg from '@/components/ui/veredelung.png';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import logoImg from './components/logo.png';
import heroVideo from './components/1.mp4';
import { LoadingPage } from './components/ui/loading-page';
import { ImageGallery } from './components/ui/image-gallery';

// --- Utility ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

gsap.registerPlugin(ScrollTrigger);

// --- Components ---

const Button = ({
  children,
  className = "",
  variant = "primary",
  onClick = () => { }
}: {
  children: React.ReactNode,
  className?: string,
  variant?: "primary" | "accent" | "outline",
  onClick?: () => void
}) => {
  const variants = {
    primary: "bg-obsidian text-ivory hover:bg-champagne hover:text-obsidian",
    accent: "bg-champagne text-obsidian hover:bg-obsidian hover:text-ivory",
    outline: "border border-obsidian/20 text-obsidian hover:border-obsidian hover:bg-obsidian hover:text-ivory"
  };

  return (
    <button
      onClick={onClick}
      className={cn(
        "group px-8 py-4 rounded-full font-sans font-bold uppercase tracking-widest text-[10px] flex items-center gap-2 transition-all duration-500 hover:scale-105 active:scale-95",
        variants[variant],
        className
      )}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
    </button>
  );
};

const Logo = ({ className, isScrolled }: { className?: string, isScrolled?: boolean }) => (
  <a
    href="#hero"
    className={cn("flex items-center gap-4 group transition-transform duration-300 hover:scale-105", className)}
  >
    <div className="relative w-14 h-14 flex items-center justify-center">
      <img
        src={logoImg}
        alt="Goldene Schere Logo"
        className="w-full h-full object-contain transition-all duration-300"
      />
    </div>

    <div className="flex flex-col leading-none">
      <span className={cn(
        "font-sans font-black text-xl tracking-tighter uppercase transition-colors duration-500",
        isScrolled ? "text-obsidian" : "text-ivory"
      )}>
        Goldene Schere
      </span>
    </div>
  </a>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Galerie", href: "#gallery" },
    { name: "Über Uns", href: "#philosophy" },
    { name: "Services", href: "#services" },
    { name: "Kontakt", href: "#footer" }
  ];

  return (
    <>
      <nav
        className={cn(
          "fixed top-8 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-out px-6 py-3 rounded-full flex items-center gap-8",
          isScrolled
            ? "bg-ivory/60 backdrop-blur-xl border border-obsidian/5 shadow-2xl w-[90%] max-w-4xl"
            : "bg-transparent w-auto"
        )}
      >
        <Logo isScrolled={isScrolled} />

        <div className={cn(
          "hidden md:flex items-center gap-8 font-mono text-[10px] uppercase tracking-[0.2em] font-bold",
          isScrolled ? "text-obsidian/60" : "text-ivory/60"
        )}>
          {navLinks.map(link => (
            <a key={link.name} href={link.href} className="hover:text-champagne transition-colors relative group">
              {link.name}
            </a>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-4">
          <button
            onClick={() => setIsMenuOpen(true)}
            className="md:hidden p-2 text-ivory"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={cn(
        "fixed inset-0 z-[100] bg-obsidian transition-transform duration-700 ease-expo flex flex-col",
        isMenuOpen ? "translate-y-0" : "-translate-y-full"
      )}>
        <div className="p-10 flex justify-between items-center">
          <Logo isScrolled={false} />
          <button
            onClick={() => setIsMenuOpen(false)}
            className="p-4 text-ivory hover:text-champagne transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
        </div>

        <div className="flex-grow flex flex-col justify-center px-10">
          <span className="font-mono text-champagne text-[10px] uppercase tracking-[0.5em] mb-12 block opacity-50">
            Menü
          </span>
          <div className="flex flex-col gap-6">
            {navLinks.map((link, i) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="font-sans font-black text-5xl text-ivory uppercase tracking-tighter hover:text-champagne transition-all duration-500 hover:translate-x-4"
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        <div className="p-10 border-t border-white/5 flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-8">
            <div>
              <span className="font-mono text-champagne text-[8px] uppercase tracking-widest mb-4 block opacity-40">Social</span>
              <div className="flex flex-col gap-2 text-sm text-ivory/60">
                <a href="#" className="hover:text-ivory transition-colors">Instagram</a>
                <a href="#" className="hover:text-ivory transition-colors">Facebook</a>
              </div>
            </div>
            <div>
              <span className="font-mono text-champagne text-[8px] uppercase tracking-widest mb-4 block opacity-40">Kontakt</span>
              <div className="flex flex-col gap-2 text-sm text-ivory/60">
                <span>0431 28900651</span>
                <span>Kiel, DE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance sequence
      const tl = gsap.timeline({ delay: 0.5 });
      
      tl.from(".hero-razors", { scale: 0, rotation: 180, opacity: 0, duration: 1.2, ease: "back.out(1.7)" })
        .from(".hero-title-main", { y: 40, opacity: 0, duration: 1, ease: "expo.out" }, "-=0.6")
        .from(".hero-title-sub", { y: -20, opacity: 0, duration: 1, ease: "expo.out" }, "-=0.8")
        .from(".hero-curved-text", { opacity: 0, duration: 1 }, "-=0.5");

      // Parallax video
      gsap.to(videoRef.current, {
        yPercent: 15,
        scale: 1.1,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={containerRef} className="relative h-[100dvh] w-full overflow-hidden bg-obsidian flex items-center justify-center">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          src={heroVideo}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-30 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/60 via-transparent to-obsidian" />
      </div>

      {/* Content — Centered Vintage Style */}
      <div className="relative z-10 flex flex-col items-center text-center p-8 max-w-4xl w-full">
        
        {/* Top Header Row (Razors Only) */}
        <div className="flex items-center justify-center mb-2">
          <div className="hero-razors w-20 h-20 md:w-28 md:h-28 text-champagne drop-shadow-[0_0_10px_rgba(196,164,132,0.3)]">
            <svg viewBox="0 0 200 200" className="w-full h-full fill-current">
              {/* Crossed Razors SVG */}
              <g transform="rotate(-45 100 100)">
                <rect x="95" y="40" width="10" height="120" rx="5" />
                <path d="M100 40c-20 0-40 10-40 30s20 30 40 30" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
              </g>
              <g transform="rotate(45 100 100)">
                <rect x="95" y="40" width="10" height="120" rx="5" />
                <path d="M100 40c20 0 40 10 40 30s-20 30-40 30" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
              </g>
              <circle cx="100" cy="90" r="10" className="fill-obsidian" />
              <circle cx="100" cy="90" r="4" className="fill-champagne" />
            </svg>
          </div>
        </div>

        {/* Main Title Section */}
        <div className="flex flex-col mb-12 select-none relative">
          <h1 className="hero-title-main font-serif italic text-7xl md:text-[10rem] text-ivory leading-none relative z-10 drop-shadow-2xl">
            Goldene
          </h1>
          <h1 className="hero-title-sub font-sans font-black text-6xl md:text-[8rem] text-champagne leading-none tracking-tighter -mt-4 md:-mt-8 drop-shadow-lg">
            Schere
          </h1>
          
          {/* Decorative swashes (mimic swashes in image) */}
          <div className="absolute -left-12 top-1/2 -translate-y-1/2 w-24 h-px bg-gradient-to-r from-transparent to-champagne/40 hidden md:block" />
          <div className="absolute -right-12 top-1/2 -translate-y-1/2 w-24 h-px bg-gradient-to-l from-transparent to-champagne/40 hidden md:block" />
        </div>

        {/* Curved Text Arc (Mimic "Gentlemen's Cut and Shave") */}
        <div className="hero-curved-text mb-12 flex flex-col items-center">
          <div className="w-64 md:w-80 h-1 bg-gradient-to-r from-transparent via-champagne/30 to-transparent mb-4" />
          <span className="font-mono text-[10px] md:text-xs text-ivory/60 uppercase tracking-[0.6em] font-bold">
            ExKLUSIVE HAARKUNST IN KIEL
          </span>
          <div className="w-48 md:w-64 h-px bg-gradient-to-r from-transparent via-champagne/20 to-transparent mt-4" />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 flex flex-col items-center gap-3 opacity-20">
        <span className="font-mono text-[8px] uppercase tracking-[0.4em] text-ivory">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-champagne to-transparent" />
      </div>
    </section>
  );
};

const ProofStrip = () => {
  const stats = [
    { value: "15k+", label: "Zufriedene Kunden" },
    { value: "12", label: "Meister-Jahre" },
    { value: "4.9★", label: "Google Rating" },
    { value: "100%", label: "Präzision" },
    { value: "Kiel", label: "Homebase" },
    { value: "15k+", label: "Zufriedene Kunden" },
    { value: "12", label: "Meister-Jahre" },
    { value: "4.9★", label: "Google Rating" }
  ];

  return (
    <div className="bg-obsidian py-8 overflow-hidden border-y border-white/5 scroll-reveal">
      <div className="flex gap-16 animate-scroll whitespace-nowrap">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex gap-16 items-center">
            {stats.map((stat, j) => (
              <div key={j} className="flex items-center gap-4">
                <span className="font-sans font-black text-2xl text-ivory uppercase tracking-tighter">{stat.value}</span>
                <span className="font-mono text-[10px] text-champagne uppercase tracking-widest">{stat.label}</span>
                <span className="text-white/20 ml-8">|</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <style>{`
        @keyframes scrollLeft {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scrollLeft 30s linear infinite;
        }
      `}</style>
    </div>
  );
};

const Philosophy = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 40,
        duration: 1.2,
        stagger: 0.1,
        ease: "expo.out"
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophy" ref={sectionRef} className="relative py-48 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

          <div className="lg:col-span-5 about-reveal">
            <span className="font-mono text-champagne text-[10px] uppercase tracking-[0.6em] mb-10 block">
              Was wir anbieten
            </span>
            <h2 className="font-serif italic text-6xl md:text-[8vw] text-obsidian mb-12 leading-[0.85] tracking-tighter">
              Tradition trifft <br /> <span className="text-champagne">Moderne.</span>
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-12 about-reveal">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <p className="font-body text-obsidian/60 text-lg leading-relaxed">
                Der Salon „Goldene Schere“ in Kiel ist mehr als nur ein Friseur. Er ist ein Ort, an dem traditionelle Handwerkskunst auf zeitgemäße Ästhetik trifft. Seit über einem Jahrzehnt begleiten wir unsere Kunden auf dem Weg zu ihrem perfekten Stil.
              </p>
              <p className="font-body text-obsidian/40 text-base leading-relaxed">
                Unsere Leidenschaft für Details und unser Streben nach Exzellenz machen uns zur ersten Adresse für anspruchsvolle Haarkunst in der Region. Wir glauben an die Kraft eines perfekten Schnitts.
              </p>
            </div>

            <div className="p-12 bg-obsidian text-ivory rounded-[3rem] relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-1000">
                <Scissors className="w-32 h-32 text-champagne" />
              </div>
              <div className="relative z-10">
                <h3 className="font-serif italic text-3xl mb-6">Meister-Team</h3>
                <div className="flex items-center gap-8">
                  <div className="flex -space-x-4">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="w-14 h-14 rounded-full border-4 border-obsidian bg-champagne/20 backdrop-blur-sm flex items-center justify-center text-xs font-bold text-champagne">
                        {String.fromCharCode(64 + i)}
                      </div>
                    ))}
                  </div>
                  <div className="h-px flex-grow bg-champagne/20" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-champagne">Certified Excellence</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-8 bg-ivory rounded-[2.5rem] border border-obsidian/5">
                <MapPin className="w-6 h-6 text-champagne mb-4" />
                <h4 className="font-serif italic text-xl mb-2">Lage</h4>
                <p className="text-xs text-obsidian/40 leading-relaxed">
                  Kirchhofallee 44–48, Kiel.
                </p>
              </div>
              <div className="p-8 bg-ivory rounded-[2.5rem] border border-obsidian/5">
                <ShieldCheck className="w-6 h-6 text-champagne mb-4" />
                <h4 className="font-serif italic text-xl mb-2">Vorteile</h4>
                <p className="text-xs text-obsidian/40 leading-relaxed">
                  Barrierefrei & Familienfreundlich.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

const FlowingElixir = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;
    let animationFrameId: number;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.005;

      ctx.strokeStyle = '#C9A84C';
      ctx.lineWidth = 1.5;

      for (let i = 0; i < 12; i++) {
        ctx.beginPath();
        ctx.globalAlpha = 0.1 + (i / 12) * 0.2;
        const yOffset = Math.sin(time + i * 0.5) * 40;
        ctx.moveTo(0, canvas.height / 2 + yOffset);

        for (let x = 0; x < canvas.width; x += 5) {
          const y = canvas.height / 2 +
            Math.sin(x * 0.004 + time + i * 0.2) * 80 +
            Math.cos(x * 0.002 - time * 0.5) * 40 +
            yOffset;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-60 mix-blend-screen" />;
};

const Protocol = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card');
      cards.forEach((card: any, i) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top top",
          pin: true,
          pinSpacing: false,
          scrub: true,
          onUpdate: (self) => {
            const progress = self.progress;
            if (i < cards.length - 1) {
              gsap.to(card, {
                scale: 1 - progress * 0.08,
                filter: `blur(${progress * 16}px) brightness(${1 - progress * 0.4})`,
                opacity: 1 - progress * 0.5,
                duration: 0.1
              });
            }
          }
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const steps = [
    {
      id: "01",
      title: "Analyse",
      desc: "Wir beginnen mit einer tiefgehenden Beratung, um Ihre Wünsche und Ihren Haartyp perfekt zu verstehen.",
      img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800",
      anim: "rings"
    },
    {
      id: "02",
      title: "Skulptur",
      desc: "Mit meisterhafter Präzision formen wir Ihren neuen Look – Millimeter für Millimeter.",
      img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=800",
      anim: "laser"
    },
    {
      id: "03",
      title: "Veredelung",
      desc: "Die Krönung Ihres Besuchs. Mit exklusiven Elixieren und meisterhaftem Styling vollenden wir Ihr neues Ich.",
      img: null,
      anim: "elixir",
      cta: true
    }
  ];

  return (
    <section id="services" ref={containerRef} className="bg-obsidian">
      {steps.map((step, i) => (
        <div key={step.id} className="protocol-card h-screen w-full flex items-center justify-center p-8 md:p-24">
          <div className="bg-ivory w-full h-full rounded-[3rem] overflow-hidden grid grid-cols-1 lg:grid-cols-2 shadow-2xl relative">
            <div className="p-12 md:p-24 flex flex-col justify-center relative z-10">
              <span className="font-mono text-champagne text-sm mb-6">{step.id} — UNSERE BEHANDLUNGEN</span>
              <h2 className="font-sans font-black text-5xl md:text-8xl uppercase tracking-tighter mb-8 leading-none">
                {step.title}
              </h2>
              <p className={cn("font-body text-obsidian/60 text-lg leading-relaxed max-w-md", step.cta && "mb-12")}>
                {step.desc}
              </p>
              {step.cta && (
                <Button
                  onClick={() => document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' })}
                  variant="primary"
                  className="w-fit"
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  Hier Finden Sie Uns
                </Button>
              )}
            </div>
            {step.img ? (
              <div className="relative h-full hidden lg:block overflow-hidden">
                <img
                  src={step.img}
                  alt={step.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-obsidian/20" />

                {/* Ambient Animations */}
                {step.anim === "rings" && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-30">
                    <div className="w-64 h-64 border-2 border-dashed border-champagne rounded-full animate-[spin_20s_linear_infinite]" />
                    <div className="absolute w-48 h-48 border-2 border-dashed border-champagne rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                  </div>
                )}
                {step.anim === "laser" && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-20">
                    <div className="w-full h-px bg-champagne shadow-[0_0_10px_#C9A84C] animate-[laser_4s_ease-in-out_infinite]" />
                    <style>{`
                      @keyframes laser {
                        0%, 100% { transform: translateY(-200px); }
                        50% { transform: translateY(200px); }
                      }
                    `}</style>
                  </div>
                )}
                {step.anim === "elixir" && (
                  <div className="absolute inset-0">
                    <FlowingElixir />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-champagne/5 to-transparent" />
                  </div>
                )}
              </div>
            ) : (
              <div className="relative h-full hidden lg:flex items-center justify-center p-24 bg-champagne/10 overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <FlowingElixir />
                </div>
                <div className="relative z-10 text-center">
                  <Logo isScrolled={true} className="mb-12 scale-150" />
                  <p className="font-mono text-obsidian/40 text-[10px] uppercase tracking-widest">
                    Ihre Transformation beginnt hier
                  </p>
                </div>
              </div>
            )}

            {/* Progress Line */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-obsidian/5">
              <div
                className="w-full bg-champagne transition-all duration-300"
                style={{ height: `${((i + 1) / steps.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

const Membership = () => {
  return (
    <section className="py-48 px-8 bg-ivory relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <span className="font-mono text-champagne text-[10px] uppercase tracking-[0.5em] mb-8 block scroll-reveal">
          Exklusivität
        </span>
        <h2 className="font-serif italic text-4xl md:text-8xl mb-12 scroll-reveal">
          Bereit für Ihre <span className="text-champagne">Transformation?</span>
        </h2>
        <p className="font-body text-obsidian/60 text-lg mb-12 max-w-2xl mx-auto scroll-reveal">
          Sichern Sie sich Ihren Platz in unserem Atelier. Wir nehmen uns die Zeit, die Ihr Stil verdient.
        </p>
        <div className="flex justify-center scroll-reveal">
          <Button
            onClick={() => document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' })}
            variant="primary"
            className="!px-12 !py-6 !text-sm"
          >
            Sichern Sie sich Ihren Termin
          </Button>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="footer" className="bg-obsidian text-ivory pt-32 pb-12 px-8 rounded-t-[4rem]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          {/* Brand */}
          <div className="flex flex-col">
            <Logo isScrolled={false} className="mb-8" />
            <p className="text-ivory/40 max-w-xs mb-8 leading-relaxed text-sm">
              Präzision, Stil und Selbstbewusstsein in jedem Schnitt. Ihr Premium-Atelier in Kiel.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-mono text-champagne text-[10px] uppercase tracking-widest mb-8">Navigation</h4>
            <ul className="space-y-4 text-sm text-ivory/40">
              <li><a href="#hero" className="hover:text-ivory transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-ivory transition-colors">Unsere Leistungen</a></li>
              <li><a href="#philosophy" className="hover:text-ivory transition-colors">Was wir anbieten</a></li>
              <li><a href="#protocol" className="hover:text-ivory transition-colors">Unsere Behandlungen</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-mono text-champagne text-[10px] uppercase tracking-widest mb-8">Kontakt</h4>
            <ul className="space-y-4 text-sm text-ivory/40">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-champagne shrink-0 mt-0.5" />
                <a
                  href="https://www.google.com/maps/place/Goldene+Schere+-+Ihr+Friseur+in+Kiel/@54.3169437,10.1196451,17z/data=!3m1!5s0x47b25662703a0fdd:0x99d36429ab9bc85f!4m6!3m5!1s0x47b257e5a5505ef9:0x1ba4f2cf13c14492!8m2!3d54.3169406!4d10.12222!16s%2Fg%2F11h6g63nbd?entry=ttu&g_ep=EgoyMDI2MDMxNy4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ivory transition-colors"
                >
                  Kirchhofallee 44–48, 24114 Kiel, Deutschland
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-champagne shrink-0" />
                <span>0431 28900651</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-champagne shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <span>Di-Fr: 09:00 – 18:00</span>
                  <span>Sa: 09:00 – 13:00</span>
                  <span>Mo & So: Geschlossen</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Status & Map */}
          <div className="flex flex-col gap-8">
            <div className="flex justify-center lg:justify-start">
              <LocationMap
                location="Kiel, Kirchhofallee"
                coordinates="54.3169° N, 10.1222° E"
                className="scale-90 origin-top-left"
              />
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-ivory/5 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-[10px] text-ivory/40 uppercase tracking-[0.3em]">
              © 2026 Goldene Schere. Crafted for Excellence.
            </p>
            <div className="flex items-center justify-center md:justify-start gap-2">
              <div className="h-px w-8 bg-champagne/30" />
              <span className="font-mono text-xs text-champagne font-bold uppercase tracking-widest">Created by</span>
              <a 
                href="https://ahmadportfolio7.netlify.app/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-ivory hover:text-champagne transition-all duration-500 font-black text-lg tracking-tighter underline decoration-champagne/40 underline-offset-8"
              >
                ahmad
              </a>
            </div>
          </div>
          <div className="flex gap-8 font-mono text-[9px] text-ivory/20 uppercase tracking-widest">
            <a href="#" className="hover:text-ivory transition-colors">Impressum</a>
            <a href="#" className="hover:text-ivory transition-colors">Datenschutz</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Scroll to top on refresh
    window.scrollTo(0, 0);
    
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative font-sans selection:bg-champagne selection:text-obsidian">
      {loading && <LoadingPage onComplete={() => setLoading(false)} />}
      
      <div className={cn("transition-opacity duration-1000", loading ? "opacity-0" : "opacity-100")}>
        <Navbar />

        <main>
          <Hero />
          <ImageGallery />
          <ProofStrip />
          <Philosophy />
          <Protocol />
          <Membership />
        </main>

        <Footer />
      </div>
    </div>
  );
}
