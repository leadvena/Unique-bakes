import React from 'react';
import { Page } from '../types';
import { Facebook, Instagram, MapPin, Heart, Mail, MessageSquare } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNav = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="app-footer" className="bg-brand-brown text-brand-ivory border-t-4 border-brand-rose">
      {/* Upper Footer section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          
          {/* Column 1: Brand details */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl text-brand-pink tracking-tight">Unique Bakes</h3>
            <p className="text-brand-ivory/80 text-sm leading-relaxed max-w-sm">
              Artisan cupcake bouquets designed to look like fresh blossoms & taste absolutely spectacular. Handcrafted with passion in Bolton, Lancashire.
            </p>
            <div className="flex items-center space-x-2 text-brand-pink text-xs">
              <MapPin className="h-4 w-4" />
              <span>Bolton, Greater Manchester & Lancashire, UK</span>
            </div>
          </div>

          {/* Column 2: Order Information & CTA */}
          <div className="space-y-4 bg-brand-rose/20 p-6 rounded-2xl border border-brand-pink/20">
            <h4 className="font-serif text-lg text-brand-pink font-semibold">Ready to Celebrate?</h4>
            <p className="text-xs text-brand-ivory/90 leading-relaxed">
              We operate exclusively on a pre-order basis to guarantee absolute freshness of buttercream details and sponge texture.
            </p>
            <div className="pt-2 space-y-2">
              <span className="block text-xs font-semibold uppercase tracking-wider text-brand-pink">
                💖 Orders via Facebook DM
              </span>
              <a 
                id="footer-facebook-dm-link"
                href="https://facebook.com/uniquebakesbolton" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-brand-rose hover:bg-white hover:text-brand-rose text-white text-xs font-bold px-4 py-2 rounded-full transition-all shadow-sm"
              >
                <Facebook className="h-3.5 w-3.5" />
                <span>Message on Facebook DM</span>
              </a>
            </div>
          </div>

          {/* Column 3: Quick Navigation links */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg text-brand-pink font-semibold">Explore Our Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  id="footer-nav-home"
                  onClick={() => handleNav('home')} 
                  className="text-brand-ivory/70 hover:text-brand-pink transition-colors text-left cursor-pointer"
                >
                  Welcome & Specialties
                </button>
              </li>
              <li>
                <button 
                  id="footer-nav-creations"
                  onClick={() => handleNav('creations')} 
                  className="text-brand-ivory/70 hover:text-brand-pink transition-colors text-left cursor-pointer"
                >
                  Creations Gallery
                </button>
              </li>
              <li>
                <button 
                  id="footer-nav-occasions"
                  onClick={() => handleNav('occasions')} 
                  className="text-brand-ivory/70 hover:text-brand-pink transition-colors text-left cursor-pointer"
                >
                  Custom Occasions
                </button>
              </li>
              <li>
                <button 
                  id="footer-nav-order"
                  onClick={() => handleNav('order')} 
                  className="text-brand-ivory/70 hover:text-brand-pink transition-colors text-left cursor-pointer"
                >
                  Inquiry Quote Form
                </button>
              </li>
              <li>
                <button 
                  id="footer-nav-contact"
                  onClick={() => handleNav('contact')} 
                  className="text-brand-ivory/70 hover:text-brand-pink transition-colors text-left cursor-pointer"
                >
                  Contact & Area Map
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower footer section */}
        <div className="mt-12 pt-8 border-t border-brand-pink/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-ivory/60">
          <div>
            &copy; {currentYear} Unique Bakes Bolton. Handcrafted with love.
          </div>
          <div className="flex items-center space-x-1">
            <span>Beautifully made for your sweetness by</span>
            <Heart className="h-3 w-3 text-brand-pink fill-brand-pink" />
            <span className="font-serif italic text-brand-pink pr-1">Unique Bakes</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
