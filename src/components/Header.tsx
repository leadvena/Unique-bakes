import React, { useState } from 'react';
import { Page } from '../types';
import { Menu, X, Flower } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

export default function Header({ currentPage, setCurrentPage }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems: { label: string; id: Page }[] = [
    { label: 'Home', id: 'home' },
    { label: 'Our Creations', id: 'creations' },
    { label: 'Occasions', id: 'occasions' },
    { label: 'Order Inquiry', id: 'order' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (pageId: Page) => {
    setCurrentPage(pageId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header id="app-header" className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-brand-pink/20 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Brand Section */}
          <button 
            id="nav-logo-btn"
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-2 text-left group cursor-pointer"
          >
            <div className="p-2 rounded-full bg-brand-pink/30 text-brand-rose transition-transform group-hover:rotate-12 duration-300">
              <Flower className="h-6 w-6" />
            </div>
            <div>
              <span className="block text-2xl font-serif tracking-tight text-brand-brown font-semibold">
                Unique Bakes
              </span>
              <span className="block text-[10px] uppercase tracking-widest text-brand-rose/80 font-medium">
                Artisan Cupcake Bouquets
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden md:flex space-x-8 items-center">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  id={`nav-item-desktop-${item.id}`}
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative text-sm font-medium tracking-wide transition-colors py-2 cursor-pointer ${
                    isActive 
                      ? 'text-brand-rose font-semibold' 
                      : 'text-brand-brown/70 hover:text-brand-rose'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-rose rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
            <button
              id="cta-desktop-order"
              onClick={() => handleNavClick('order')}
              className="ml-4 px-5 py-2.5 rounded-full bg-brand-rose text-white text-xs font-semibold uppercase tracking-wider hover:bg-brand-brown transition-all shadow-md shadow-brand-rose/20 cursor-pointer"
            >
              Request Quote
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-brand-brown hover:text-brand-rose hover:bg-brand-pink/10 transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-brand-pink/20 bg-brand-ivory overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navItems.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    id={`nav-item-mobile-${item.id}`}
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`block w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all ${
                      isActive
                        ? 'bg-brand-pink/30 text-brand-rose font-bold pl-6'
                        : 'text-brand-brown/80 hover:bg-brand-pink/10 hover:text-brand-rose pl-4'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              
              <div className="pt-4 px-4">
                <button
                  id="cta-mobile-order"
                  onClick={() => handleNavClick('order')}
                  className="w-full text-center py-3 rounded-full bg-brand-rose text-white font-semibold uppercase text-xs tracking-wider shadow-md hover:bg-brand-brown transition-all"
                >
                  Order Inquiry Form
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
