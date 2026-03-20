import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Instagram, Play, ExternalLink } from 'lucide-react';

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
    const ctx = gsap.context(() => {
      gsap.from(".gallery-title", {
        y: 40,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%"
        }
      });

      gsap.from(".reel-card", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".reels-grid",
          start: "top 85%"
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="gallery" ref={sectionRef} className="py-32 bg-[#faf9f6] relative overflow-hidden">
      {/* Background decoration - Subtle texture/shade */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/felt-paper.png")` }} />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-full h-48 bg-gradient-to-b from-black/5 to-transparent blur-3xl opacity-50" />

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="gallery-title text-center mb-24">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Instagram className="w-5 h-5 text-obsidian/40" />
            <span className="font-mono text-xs text-obsidian/40 uppercase tracking-[0.4em]">Instagram Feed</span>
          </div>
          <h2 className="font-serif italic text-5xl md:text-7xl text-obsidian mb-6 underline decoration-champagne/30 underline-offset-8">Ergebnisse & Stil</h2>
          <p className="font-body text-obsidian/60 text-sm md:text-base max-w-xl mx-auto tracking-wide italic">
            Entdecken Sie unsere neuesten Arbeiten und lassen Sie sich von erstklassiger Haarkunst inspirieren.
          </p>
        </div>

        <div className="reels-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {REELS.map((reel) => (
            <div 
              key={reel.id}
              className="reel-card group relative aspect-[9/16] overflow-hidden rounded-xl bg-white border border-obsidian/10 shadow-sm transition-all duration-700 hover:shadow-2xl hover:-translate-y-2 flex items-center justify-center p-0"
            >
              {/* Instagram Official Embed */}
              <iframe 
                src={`${reel.reelUrl}embed`}
                className="w-full h-full border-0 absolute inset-0 scale-[1.01]"
                scrolling="no"
                allowTransparency={true}
                allow="encrypted-media"
                title={`Instagram Reel ${reel.id}`}
              />
              
              {/* Loading Placeholder behind iframe */}
              <div className="absolute inset-0 -z-10 flex flex-col items-center justify-center bg-[#faf9f6]">
                <div className="w-8 h-8 rounded-full border-2 border-champagne border-t-transparent animate-spin mb-4" />
                <span className="font-mono text-[10px] text-obsidian/40 uppercase tracking-widest">Lade Reel...</span>
              </div>
            </div>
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
