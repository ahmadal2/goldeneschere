import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Scissors } from 'lucide-react';

interface LoadingPageProps {
  onComplete: () => void;
}

export const LoadingPage: React.FC<LoadingPageProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scissorsRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          // Final snip animation
          gsap.to(scissorsRef.current, {
            scale: 0.8,
            duration: 0.1,
            yoyo: true,
            repeat: 1,
            onComplete: () => {
              // Exit animation
              const exitTl = gsap.timeline({
                onComplete: onComplete
              });

              exitTl.to(".loading-content", {
                opacity: 0,
                y: -40,
                duration: 0.8,
                ease: "power4.inOut"
              });

              exitTl.to(containerRef.current, {
                clipPath: "inset(0 0 100% 0)",
                duration: 1.2,
                ease: "expo.inOut"
              }, "-=0.4");
            }
          });
        }
      });

      // Entrance
      tl.fromTo(".loading-text-clip", 
        { y: "100%", opacity: 0 }, 
        { y: "0%", opacity: 1, duration: 1, ease: "expo.out", stagger: 0.1 }
      );

      // Progress animation
      tl.to({}, {
        duration: 3,
        onUpdate: function() {
          const p = Math.round(this.progress() * 100);
          setProgress(p);
        }
      }, "-=0.5");

      // Floating scissors animation
      gsap.to(".bg-scissors", {
        rotate: 360,
        duration: 20,
        repeat: -1,
        ease: "none"
      });

    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[9999] bg-obsidian flex flex-col items-center justify-center overflow-hidden"
      style={{ clipPath: "inset(0 0 0% 0)" }}
    >
      {/* Background large scissors */}
      <div className="bg-scissors absolute opacity-[0.03] pointer-events-none">
        <Scissors className="w-[80vw] h-[80vw] text-champagne" strokeWidth={0.5} />
      </div>

      <div className="loading-content relative z-10 flex flex-col items-center">
        {/* Title Section */}
        <div className="mb-16 text-center">
          <div className="overflow-hidden mb-2">
            <h1 className="loading-text-clip font-serif italic text-6xl md:text-9xl text-champagne leading-none">
              Goldene
            </h1>
          </div>
          <div className="overflow-hidden">
            <h1 className="loading-text-clip font-sans font-black text-6xl md:text-9xl text-ivory tracking-tighter leading-none uppercase">
              Schere
            </h1>
          </div>
        </div>

        {/* Modern Progress Section */}
        <div className="w-64 md:w-96 flex flex-col gap-8">
          <div className="flex justify-between items-end font-mono">
            <div className="flex flex-col">
              <span className="text-[10px] text-champagne uppercase tracking-[0.4em] mb-2">Establishing Excellence</span>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl text-ivory font-bold">{progress}</span>
                <span className="text-xs text-ivory/40">%</span>
              </div>
            </div>
            
            <div 
              ref={scissorsRef} 
              className="text-champagne mb-1 transition-all duration-300"
              style={{ paddingLeft: `${progress * 0.64}%` }} // Adjust based on width
            >
              <Scissors className="w-6 h-6 rotate-90" />
            </div>
          </div>

          <div className="h-[2px] w-full bg-white/5 relative overflow-hidden">
            <div 
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-transparent via-champagne to-champagne origin-left transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <div className="flex justify-between text-[9px] font-mono text-ivory/20 uppercase tracking-[0.3em]">
            <span>Est. 2019</span>
            <span>Kiel, DE</span>
          </div>
        </div>
      </div>

      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-champagne/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-champagne/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />
    </div>
  );
};
