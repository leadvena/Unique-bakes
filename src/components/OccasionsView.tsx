import React from 'react';
import { Page } from '../types';
import { OCCASIONS_DATA } from '../data';
import { motion } from 'motion/react';
import { 
  Heart, Cake, Baby, Sparkles, Gift, Briefcase, Moon, ArrowRight 
} from 'lucide-react';

interface OccasionsViewProps {
  setCurrentPage: (page: Page) => void;
}

export default function OccasionsView({ setCurrentPage }: OccasionsViewProps) {
  
  // Dynamic icon map to translate strings to actual Lucide components
  const renderIcon = (name: string) => {
    switch (name) {
      case 'Heart': return <Heart className="h-6 w-6 text-brand-rose" />;
      case 'Cake': return <Cake className="h-6 w-6 text-brand-rose" />;
      case 'Baby': return <Baby className="h-6 w-6 text-brand-rose" />;
      case 'Sparkles': return <Sparkles className="h-6 w-6 text-brand-rose" />;
      case 'Moon': return <Moon className="h-6 w-6 text-brand-rose" />;
      case 'Briefcase': return <Briefcase className="h-6 w-6 text-brand-rose" />;
      case 'Gift': return <Gift className="h-6 w-6 text-brand-rose" />;
      default: return <Sparkles className="h-6 w-6 text-brand-rose" />;
    }
  };

  const handleInquiry = (occasionName: string) => {
    setCurrentPage('order');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    sessionStorage.setItem('selected_inquiry_occasion', occasionName);
  };

  return (
    <div id="occasions-view-container" className="py-10 md:py-16 space-y-16">
      
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 max-w-2xl">
        <span className="text-xs font-semibold tracking-widest text-brand-rose uppercase">Crafted Memories</span>
        <h1 className="text-4xl md:text-5xl font-serif text-brand-brown">Occasions We Celebrate</h1>
        <p className="text-sm text-brand-brown/70 leading-relaxed">
          From grand, high-fashion wedding setups in central Manchester to thoughtful, intimate surprise deliveries right here in Bolton, we create gorgeous floral statements for every dream milestone.
        </p>
      </div>

      {/* Occasions Alternating Rows Display */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 md:space-y-24">
        {OCCASIONS_DATA.map((occ, index) => {
          const isEven = index % 2 === 0;
          return (
            <div 
              id={`occasion-row-${occ.id}`}
              key={occ.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
            >
              {/* Media Block (ordered first on mobile, alternating on desktop) */}
              <div className={`md:col-span-6 ${isEven ? 'md:order-1' : 'md:order-2'}`}>
                <div className="relative group rounded-3xl overflow-hidden border border-brand-pink/30 shadow-md aspect-4/3 bg-white">
                  <img 
                    src={occ.image} 
                    alt={occ.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/30 to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Text / Copy block */}
              <div className={`md:col-span-6 space-y-4 text-left ${isEven ? 'md:order-2' : 'md:order-1'}`}>
                
                {/* Micro heading line */}
                <div className="inline-flex items-center space-x-2 bg-brand-pink/20 border border-brand-pink/30 px-3 py-1.5 rounded-full">
                  {renderIcon(occ.iconName)}
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-rose">
                    {occ.name} Planning
                  </span>
                </div>

                <h3 className="font-serif text-2xl md:text-3xl font-bold text-brand-brown tracking-tight">
                  {occ.name} Celebration Services
                </h3>
                
                <p className="text-brand-brown/80 font-serif italic text-base leading-relaxed">
                  {occ.description}
                </p>

                <p className="text-brand-brown/70 text-sm leading-relaxed font-light">
                  {occ.longDescription}
                </p>

                {/* Call Action Button */}
                <div className="pt-4">
                  <button
                    id={`btn-occasion-cta-${occ.id}`}
                    onClick={() => handleInquiry(occ.name)}
                    className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-brand-rose hover:bg-brand-brown text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md shadow-brand-rose/10 cursor-pointer"
                  >
                    <span>Inquire for {occ.name}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
