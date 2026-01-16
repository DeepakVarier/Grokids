
import React from 'react';
import { FRANCHISES } from '../constants';

const FranchiseCarousel: React.FC = () => {
  // Double the array for seamless infinite scrolling effect
  const displayFranchises = [...FRANCHISES, ...FRANCHISES];

  return (
    <div className="w-full bg-white py-12 border-y border-slate-100 overflow-hidden group">
      <div className="max-w-7xl mx-auto px-4 mb-8">
        <h3 className="text-center text-xs font-black uppercase tracking-[0.3em] text-slate-400">
          World-Class Titles From Trusted Publishers
        </h3>
      </div>
      
      <div className="relative flex overflow-x-hidden">
        <div className="py-4 animate-marquee whitespace-nowrap flex gap-12 items-center">
          {displayFranchises.map((item, idx) => (
            <div 
              key={idx} 
              className="inline-flex items-center gap-4 bg-slate-50 px-8 py-4 rounded-2xl border border-slate-100 hover:border-sky-200 hover:bg-sky-50 transition-all cursor-default shadow-sm"
            >
              <span className="text-3xl grayscale group-hover:grayscale-0 transition-all">{item.icon}</span>
              <span className="text-xl font-kids font-bold text-slate-700 group-hover:text-slate-900">
                {item.name}
              </span>
            </div>
          ))}
        </div>

        {/* Second marquee instance for seamless loop */}
        <div className="absolute top-0 py-4 animate-marquee2 whitespace-nowrap flex gap-12 items-center">
          {displayFranchises.map((item, idx) => (
            <div 
              key={`duplicate-${idx}`} 
              className="inline-flex items-center gap-4 bg-slate-50 px-8 py-4 rounded-2xl border border-slate-100 hover:border-sky-200 hover:bg-sky-50 transition-all cursor-default shadow-sm"
            >
              <span className="text-3xl grayscale group-hover:grayscale-0 transition-all">{item.icon}</span>
              <span className="text-xl font-kids font-bold text-slate-700 group-hover:text-slate-900">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee2 {
          0% { transform: translateX(50%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .animate-marquee2 {
          animation: marquee 40s linear infinite;
        }
        .group:hover .animate-marquee,
        .group:hover .animate-marquee2 {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default FranchiseCarousel;
