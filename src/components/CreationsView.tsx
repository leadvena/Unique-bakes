import React, { useState } from 'react';
import { Page, GalleryItem } from '../types';
import { GALLERY_ITEMS } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Info, ShoppingBag } from 'lucide-react';

interface CreationsViewProps {
  setCurrentPage: (page: Page) => void;
}

export default function CreationsView({ setCurrentPage }: CreationsViewProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'bouquets' | 'wedding' | 'birthday' | 'baby-shower' | 'eid' | 'prom'>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filters: { label: string; value: typeof activeFilter }[] = [
    { label: 'All Creations', value: 'all' },
    { label: 'Cupcake Bouquets', value: 'bouquets' },
    { label: 'Wedding Cake', value: 'wedding' },
    { label: 'Birthday Bakes', value: 'birthday' },
    { label: 'Baby Shower', value: 'baby-shower' },
    { label: 'Eid Specials', value: 'eid' },
    { label: 'Prom Collections', value: 'prom' }
  ];

  const filteredItems = activeFilter === 'all' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === activeFilter);

  const handleInquire = (itemName: string) => {
    setSelectedItem(null);
    setCurrentPage('order');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Store in session storage to auto-populate the color/description on order form
    sessionStorage.setItem('selected_inquiry_item', itemName);
  };

  return (
    <div id="creations-view-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 space-y-12">
      
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-semibold tracking-widest text-brand-rose uppercase">Our Masterpieces Directory</span>
        <h1 className="text-4xl md:text-5xl font-serif text-brand-brown">The Creations Gallery</h1>
        <p className="text-sm text-brand-brown/70 leading-relaxed">
          Every rose petals and petal sprays are hand-piped with 100% gourmet British buttercream. Browse our classic design templates below. Feel free to request customized colors for any item!
        </p>
      </div>

      {/* Filter Ribbon buttons */}
      <div className="flex flex-wrap items-center justify-center gap-2 pb-4 border-b border-brand-pink/20">
        {filters.map((f) => (
          <button
            id={`filter-btn-${f.value}`}
            key={f.value}
            onClick={() => setActiveFilter(f.value)}
            className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide uppercase transition-all duration-300 cursor-pointer ${
              activeFilter === f.value
                ? 'bg-brand-rose text-white shadow-md shadow-brand-rose/25'
                : 'bg-white text-brand-brown hover:bg-brand-pink/20 hover:text-brand-rose border border-brand-pink/30'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <motion.div 
        id="gallery-grid"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        layout
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              id={`gallery-card-${item.id}`}
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl overflow-hidden border border-brand-pink/30 shadow-sm flex flex-col hover:shadow-lg transition-shadow group cursor-pointer"
              onClick={() => setSelectedItem(item)}
            >
              {/* Product Card Image */}
              <div className="relative aspect-square overflow-hidden bg-brand-pink/10">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Category tag bubble */}
                <span className="absolute top-4 left-4 bg-white/95 backdrop-blur px-3 py-1.5 rounded-full text-[10px] font-bold text-brand-rose uppercase tracking-wider shadow-sm border border-brand-pink/30">
                  {item.category.replace('-', ' ')}
                </span>

                {/* Over-the-image interactive label indicator hint */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-brown/80 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-between text-white">
                  <span className="text-xs font-semibold uppercase tracking-wider">Tap to inspect sizing</span>
                  <Info className="h-4 w-4" />
                </div>
              </div>

              {/* Product description / footer */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4 text-left">
                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-bold text-brand-brown group-hover:text-brand-rose transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-brand-brown/80 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <span className="text-xs text-brand-rose font-medium tracking-wide">
                    {item.sizeOptions ? `${item.sizeOptions.length} size variants` : 'Custom orders only'}
                  </span>
                  
                  <span className="text-xs font-bold text-brand-rose group-hover:underline inline-flex items-center space-x-1">
                    <span>Inspect details</span>
                    <span>→</span>
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* No bakes matching category */}
      {filteredItems.length === 0 && (
        <div id="no-gallery-items" className="text-center py-20 bg-white rounded-3xl border border-brand-pink/20 max-w-lg mx-auto">
          <p className="text-brand-brown/60 text-lg font-serif">No creations listed in this category yet.</p>
          <p className="text-xs text-brand-rose mt-2">But we construct bespoke bakes for all event sizes!</p>
          <button
            onClick={() => handleInquire('Bespoke Custom Cake')}
            className="mt-6 px-6 py-2.5 rounded-full bg-brand-rose text-white text-xs font-bold uppercase tracking-wider"
          >
            Inquire custom bake
          </button>
        </div>
      )}

      {/* Dynamic Details Modal Popup */}
      <AnimatePresence>
        {selectedItem && (
          <div id="creations-details-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal Backdrop overlay overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-brand-brown/70 backdrop-blur-sm"
            />
            
            {/* Modal Content Box */}
            <motion.div 
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative bg-brand-ivory rounded-[2.5rem] overflow-hidden max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-brand-pink/40"
            >
              <div className="grid grid-cols-1 md:grid-cols-2">
                
                {/* Modal Visual Left side */}
                <div className="relative h-64 md:h-full min-h-[300px]">
                  <img 
                    src={selectedItem.image} 
                    alt={selectedItem.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-brand-rose text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest font-serif shadow-sm">
                    {selectedItem.category}
                  </div>
                </div>

                {/* Modal Info Right side */}
                <div className="p-8 flex flex-col justify-between space-y-6 text-left">
                  <div className="space-y-4">
                    <button 
                      onClick={() => setSelectedItem(null)}
                      className="text-xs text-brand-rose hover:text-brand-brown transition-colors uppercase tracking-widest font-bold"
                    >
                      ← Close Window
                    </button>
                    <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-brown leading-tight">
                      {selectedItem.title}
                    </h2>
                    <p className="text-sm text-brand-brown/80 leading-relaxed">
                      {selectedItem.description}
                    </p>

                    {/* Sizing variations details */}
                    {selectedItem.sizeOptions && (
                      <div className="space-y-2 pt-2">
                        <span className="block text-xs uppercase tracking-wider text-brand-rose font-bold">
                          Available Arrangement Sizes:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedItem.sizeOptions.map((sz, idx) => (
                            <span 
                              key={idx}
                              className="px-3 py-1 rounded-lg border border-brand-rose/20 bg-brand-pink/15 text-xs text-brand-brown"
                            >
                              {sz}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 space-y-3">
                    <button
                      id="modal-cta-inquire"
                      onClick={() => handleInquire(selectedItem.title)}
                      className="w-full py-3.5 rounded-full bg-brand-rose text-white text-xs font-bold uppercase tracking-widest hover:bg-brand-brown transition-colors shadow-md flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      <span>Start Inquiry for this Design</span>
                    </button>
                    <p className="text-[10px] text-center text-brand-brown/60">
                      All arrangements are custom packaged with tissue paper, secure ribbon & gift card tags. Collection from Bolton, UK.
                    </p>
                  </div>

                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
