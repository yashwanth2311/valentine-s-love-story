
import React, { useState, useEffect, useRef } from 'react';
import { Heart, Sparkles, Quote, MousePointer2 } from 'lucide-react';
import { AppPhase } from './types';
import { MEMORIES, HEART_EMOJIS } from './constants';

export default function App() {
  const [phase, setPhase] = useState<AppPhase>('asking');
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [currentMemoryIndex, setCurrentMemoryIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [progress, setProgress] = useState(0);
  const noBtnRef = useRef<HTMLButtonElement>(null);

  // Dodging logic for "No" button
  const handleNoButtonHover = () => {
    const maxX = window.innerWidth - 150;
    const maxY = window.innerHeight - 100;
    // Ensure it doesn't just go to 0,0
    const randomX = Math.max(50, Math.floor(Math.random() * maxX));
    const randomY = Math.max(50, Math.floor(Math.random() * maxY));
    setNoButtonPos({ x: randomX, y: randomY });
  };

  const handleYesClick = () => {
    setPhase('celebrating');
  };

  const nextMemory = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentMemoryIndex((prev) => (prev + 1) % MEMORIES.length);
      setIsTransitioning(false);
      setProgress(0);
    }, 400);
  };

  useEffect(() => {
    if (phase === 'celebrating') {
      const timer = setTimeout(() => {
        setPhase('memories');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  // Automatic memory cycling and progress bar (2 seconds)
  useEffect(() => {
    if (phase === 'memories') {
      const intervalTime = 5000;
      const stepTime = 30;
      const steps = intervalTime / stepTime;
      
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            nextMemory();
            return 0;
          }
          return prev + (100 / steps);
        });
      }, stepTime);
      
      return () => clearInterval(interval);
    }
  }, [phase]);

  // Floating hearts background effect
  useEffect(() => {
    const interval = setInterval(() => {
      const heart = document.createElement('div');
      heart.className = 'heart-particle';
      heart.innerText = HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)];
      heart.style.left = Math.random() * 100 + 'vw';
      heart.style.fontSize = Math.random() * 25 + 15 + 'px';
      heart.style.opacity = (Math.random() * 0.4 + 0.2).toString();
      heart.style.animationDuration = Math.random() * 5 + 5 + 's';
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 10000);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 overflow-hidden relative selection:bg-rose-200">
      {/* Decorative Ornaments */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-10 left-10 text-rose-200 opacity-30 animate-pulse">
          <Heart size={140} strokeWidth={0.5} />
        </div>
        <div className="absolute bottom-20 right-[-50px] text-rose-200 opacity-20 rotate-45">
          <Heart size={250} strokeWidth={0.3} />
        </div>
      </div>

      {phase === 'asking' && (
        <div className="text-center z-10 max-w-2xl animate-in fade-in zoom-in duration-1000">
          <div className="mb-8 flex justify-center space-x-4">
            <Heart className="text-rose-500 heart-beat" fill="#f43f5e" size={56} />
          </div>
          
          <div className="glass p-8 md:p-12 rounded-[4rem] shadow-2xl relative overflow-hidden border-rose-100">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-rose-400 to-transparent"></div>
            
            <h2 className="font-romantic text-rose-600 text-6xl md:text-7xl mb-6">Dearest Buddulu,</h2>
            
            <div className="relative inline-block mb-8">
              <Quote className="absolute -left-10 -top-6 text-rose-100" size={48} />
              <p className="text-rose-800 text-xl md:text-2xl font-light italic leading-loose px-6">
                You are the reason for my happiest thoughts and my sweetest dreams. 
                I'm completely down for you, today and forever.
              </p>
              <Quote className="absolute -right-10 -bottom-6 text-rose-100 rotate-180" size={48} />
            </div>
            
            <h1 className="text-3xl md:text-5xl font-serif-love italic text-gray-800 mb-10 tracking-tight">
              Will you be my Valentine?
            </h1>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-12 relative min-h-[140px]">
              <button
                onClick={handleYesClick}
                className="px-16 py-6 bg-gradient-to-br from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-bold rounded-full text-2xl shadow-[0_15px_30px_-5px_rgba(244,63,94,0.5)] transform transition hover:scale-110 active:scale-95 flex items-center gap-3 z-20 group"
              >
                Yes, Always <Heart className="group-hover:fill-white transition-colors" size={24} />
              </button>

              <div className="relative">
                {noButtonPos.x === 0 && (
                   <span className="absolute -top-10 left-1/2 -translate-x-1/2 text-rose-400 text-sm font-semibold whitespace-nowrap animate-bounce flex items-center gap-1">
                     Try dare to click No <MousePointer2 size={14} />
                   </span>
                )}
                <button
                  ref={noBtnRef}
                  onMouseEnter={handleNoButtonHover}
                  onClick={handleNoButtonHover}
                  style={{
                    position: noButtonPos.x !== 0 ? 'fixed' : 'relative',
                    left: noButtonPos.x !== 0 ? `${noButtonPos.x}px` : 'auto',
                    top: noButtonPos.y !== 0 ? `${noButtonPos.y}px` : 'auto',
                    transition: 'all 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    zIndex: 30
                  }}
                  className="px-10 py-4 bg-white/40 backdrop-blur-md border border-rose-200 text-rose-300 font-medium rounded-full text-xl shadow-sm cursor-default hover:bg-rose-50 transition-colors"
                >
                  No... 🥺
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {phase === 'celebrating' && (
        <div className="text-center z-10 animate-in fade-in zoom-in-50 duration-700">
          <div className="relative mb-12">
            <div className="absolute inset-0 bg-rose-200 blur-[120px] opacity-70 rounded-full animate-pulse"></div>
            <h1 className="text-7xl md:text-9xl font-romantic text-rose-600 mb-6 relative drop-shadow-xl">
              I Love You! 🎉
            </h1>
            <p className="text-3xl text-rose-500 font-light italic animate-bounce">
              My heart is dancing with joy...
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 max-w-2xl">
            {HEART_EMOJIS.map((emoji, i) => (
              <span key={i} className="text-6xl animate-bounce" style={{ animationDelay: `${i * 0.12}s` }}>
                {emoji}
              </span>
            ))}
          </div>
        </div>
      )}

      {phase === 'memories' && (
        <div className="w-full max-w-4xl z-10 flex flex-col items-center animate-in fade-in duration-1000">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-3 text-rose-300 mb-3">
              <Sparkles size={20} className="animate-spin-slow" />
              <span className="text-xs font-serif-love italic tracking-[0.3em] uppercase">Our Sweet Memories</span>
              <Sparkles size={20} className="animate-spin-slow" />
            </div>
            <h2 className="font-romantic text-rose-600 text-5xl md:text-6xl">Forever Us</h2>
          </div>

          {/* Small Memory Polaroid Frame */}
          <div className="w-full max-w-sm bg-white p-4 pb-14 rounded-sm shadow-[0_25px_60px_-15px_rgba(0,0,0,0.15)] border border-gray-100 transform rotate-1 hover:rotate-0 transition-all duration-700 relative group">
            <div className="relative aspect-square overflow-hidden bg-rose-50 rounded-sm">
              <img
                src={MEMORIES[currentMemoryIndex].imageUrl}
                alt="Memory"
                className={`w-full h-full object-cover transition-all duration-800 ease-in-out ${isTransitioning ? 'opacity-0 scale-110 blur-sm' : 'opacity-100 scale-100 blur-0'}`}
              />
              
              {/* Progress bar line */}
              <div className="absolute bottom-0 left-0 h-1 w-full bg-rose-100/30">
                <div 
                  className="h-full bg-rose-400 transition-all duration-100 ease-linear" 
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
            
            <div className={`mt-6 px-3 text-center transition-all duration-600 ${isTransitioning ? 'opacity-0 translate-y-1' : 'opacity-100 translate-y-0'}`}>
              <span className="inline-block text-rose-300 font-serif-love text-[10px] mb-3 tracking-widest border-b border-rose-50 pb-1">
                {MEMORIES[currentMemoryIndex].date}
              </span>
              <p className="font-romantic text-gray-700 text-2xl md:text-3xl leading-snug">
                {MEMORIES[currentMemoryIndex].caption}
              </p>
            </div>

            {/* Pagination markers */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5">
              {MEMORIES.map((_, i) => (
                <div 
                  key={i} 
                  className={`h-1 rounded-full transition-all duration-500 ${i === currentMemoryIndex ? 'w-6 bg-rose-400' : 'w-1 bg-rose-100'}`}
                />
              ))}
            </div>
          </div>

          <div className="mt-14 text-center opacity-80">
            <p className="text-rose-400 font-light italic text-lg">"You are my today and all of my tomorrows."</p>
            <div className="mt-4 flex justify-center gap-1">
               <Heart size={12} fill="#fb7185" className="text-rose-400" />
               <Heart size={12} fill="#f43f5e" className="text-rose-500" />
               <Heart size={12} fill="#fb7185" className="text-rose-400" />
            </div>
          </div>
        </div>
      )}

      <style>{`
        .animate-spin-slow {
          animation: spin 6s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
