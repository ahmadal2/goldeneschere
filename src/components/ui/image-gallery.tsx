import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, Play, ExternalLink } from 'lucide-react';
import logo from '../logo.png';

// ✅ FIX 1: Register ScrollTrigger plugin ONCE at module level
gsap.registerPlugin(ScrollTrigger);

type ReelData = {
  id: number;
  reelUrl: string;
  label: string;
  url?: string;
};

const REELS: ReelData[] = [
  {
    id: 1,
    reelUrl: "https://www.instagram.com/reel/DWFTL3CjA6s/",
    label: "Professional Work"
  },
  {
    id: 2,
    reelUrl: "https://www.instagram.com/reel/DWFS1O4jNvj/",
    label: "Salon Style"
  },
  {
    id: 3,
    reelUrl: "https://www.instagram.com/reel/DV39qi6DBuL/",
    label: "Master Finish"
  },
  {
    id: 4,
    reelUrl: "https://www.instagram.com/reel/DV38aH2DBPC/",
    label: "Precise Cut"
  },
  {
    id: 5,
    reelUrl: "https://www.instagram.com/reel/DV371nbDHAa/",
    label: "Exclusive Art"
  },
  {
    id: 6,
    reelUrl: "https://www.instagram.com/reel/DVt5QFzjig3/",
    label: "Golden Finish"
  }
];

export const ImageGallery = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // ✅ FIX 2: Small delay lets the DOM fully paint before ScrollTrigger measures positions
    const timer = setTimeout(() => {
      const ctx = gsap.context(() => {

        gsap.fromTo(".gallery-title",
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            scrollTrigger: {
              trigger: ".gallery-title",
              start: "top 90%",
              // ✅ FIX 3: once:true ensures it always plays, even if already in viewport on load
              once: true,
            }
          }
        );

        gsap.fromTo(".reel-card",
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".reels-grid",
              start: "top 90%",
              once: true,
            }
          }
        );

        // ✅ FIX 4: Refresh ScrollTrigger after animations are set up,
        // in case the page layout shifted (images loaded, fonts loaded, etc.)
        ScrollTrigger.refresh();

      }, sectionRef);

      return () => ctx.revert();
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="gallery" ref={sectionRef} className="py-32 bg-[#faf9f6] relative overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/felt-paper.png")` }}
      />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-full h-48 bg-gradient-to-b from-black/5 to-transparent blur-3xl opacity-50" />

      <div className="max-w-7xl mx-auto px-8 relative z-10">

        {/* ✅ FIX 5: Set initial opacity via inline style so SSR/hydration doesn't flash invisible content.
            GSAP will override this once it runs. If JS is slow/disabled, content is still visible. */}
        <div className="gallery-title text-center mb-24" style={{ opacity: 1 }}>
          <div className="flex items-center justify-center gap-3 mb-6">
            <Instagram className="w-5 h-5 text-obsidian/40" />
            <span className="font-mono text-xs text-obsidian/40 uppercase tracking-[0.4em]">Instagram Feed</span>
          </div>
          <h2 className="font-serif italic text-5xl md:text-7xl text-obsidian mb-6 underline decoration-champagne/30 underline-offset-8">
            Ergebnisse & Stil
          </h2>
          <p className="font-body text-obsidian/60 text-sm md:text-base max-w-xl mx-auto tracking-wide italic">
            Entdecken Sie unsere neuesten Arbeiten und lassen Sie sich von erstklassiger Haarkunst inspirieren.
          </p>
        </div>

        <div className="reels-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {REELS.map((reel) => (
            <a
              key={reel.id}
              href={reel.reelUrl}
              target="_blank"
              rel="noopener noreferrer"
              // ✅ FIX 5 (continued): Same opacity:1 default for cards
              className="reel-card group relative aspect-[9/16] overflow-hidden rounded-xl bg-white border border-obsidian/10 shadow-sm transition-all duration-700 hover:shadow-2xl hover:-translate-y-2 flex items-center justify-center"
              style={{ opacity: 1 }}
            >
              <div className="w-full h-full bg-obsidian flex flex-col items-center justify-center p-8 transition-transform duration-1000 group-hover:scale-105">
                <img
                  src={logo}
                  alt={reel.label}
                  className="w-3/4 max-w-[150px] h-auto object-contain opacity-70 group-hover:opacity-100 transition-opacity duration-700"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity duration-500" />

              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 bg-obsidian/10 backdrop-blur-[1px]">
                <div className="w-16 h-16 rounded-full bg-white/20 border border-white/40 flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform duration-700">
                  <Play className="w-6 h-6 text-white fill-white" />
                </div>
              </div>

              <div className="absolute bottom-10 left-10 right-10">
                <span className="font-mono text-[10px] text-white uppercase tracking-[0.3em] block mb-2 opacity-80 group-hover:opacity-100 transition-all duration-500">
                  {reel.label}
                </span>
                <div className="h-px w-8 bg-champagne transition-all duration-500 group-hover:w-full" />
              </div>

              {/* Instagram tag */}
              <div className="absolute top-8 right-8 w-8 h-8 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center opacity-80 group-hover:opacity-100 transition-all duration-300">
                <Instagram className="w-4 h-4 text-white" />
              </div>
            </a>
          ))}
        </div>

        <div className="mt-24 text-center">
          <a
            href="https://www.instagram.com/salon_goldene_schere/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-4 px-12 py-6 bg-obsidian text-ivory font-sans font-bold text-[10px] tracking-[0.4em] uppercase overflow-hidden transition-all duration-500 hover:scale-105 shadow-xl"
          >
            <span className="relative z-10 flex items-center gap-3">
              Folgen Sie @salon_goldene_schere
              <ExternalLink className="w-3 h-3" />
            </span>
            <div className="absolute inset-0 bg-champagne translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
          </a>
        </div>
      </div>
    </section>
  );
};