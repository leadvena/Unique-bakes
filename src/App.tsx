import React, { useState } from 'react';
import { Page } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import CreationsView from './components/CreationsView';
import OccasionsView from './components/OccasionsView';
import OrderView from './components/OrderView';
import ContactView from './components/ContactView';
import Floaters from './components/Floaters';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, MapPin, Heart } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  // Multi-view renderer
  const renderActiveView = () => {
    switch (currentPage) {
      case 'home':
        return <HomeView setCurrentPage={setCurrentPage} />;
      case 'creations':
        return <CreationsView setCurrentPage={setCurrentPage} />;
      case 'occasions':
        return <OccasionsView setCurrentPage={setCurrentPage} />;
      case 'order':
        return <OrderView setCurrentPage={setCurrentPage} />;
      case 'contact':
        return <ContactView setCurrentPage={setCurrentPage} />;
      default:
        return <HomeView setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div id="unique-bakes-app-root" className="min-h-screen flex flex-col bg-[#FDF6F0] selection:bg-brand-pink selection:text-brand-brown">
      
      {/* Top Banner Notice - Premium branding element */}
      <div id="top-announcement-bar" className="bg-brand-brown text-brand-pink text-center py-2 px-4 text-xs font-semibold tracking-wide flex items-center justify-center space-x-2 border-b border-brand-rose/20">
        <Sparkles className="h-3 w-3 animate-pulse" />
        <span>Gourmet buttercream cupcake bouquets carefully crafted in Bolton, Greater Manchester</span>
        <span className="hidden sm:inline-block">|</span>
        <span className="hidden sm:inline-flex items-center space-x-1">
          <MapPin className="h-3.5 w-3.5 text-brand-pink" />
          <span>Local collection only</span>
        </span>
      </div>

      {/* Sticky Premium Nav Header */}
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main View Display with Smooth Page Slide/Fade Transitions */}
      <main id="app-main-content" className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="w-full"
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Footer Section */}
      <Footer setCurrentPage={setCurrentPage} />

      {/* Bottom Right Floating Assist buttons (WhatsApp/Facebook) */}
      <Floaters />
      
    </div>
  );
}
