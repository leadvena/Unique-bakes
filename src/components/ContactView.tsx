import React from 'react';
import { motion } from 'motion/react';
import { Page } from '../types';
import { MapPin, Mail, Facebook, Phone, Clock, Calendar, CheckSquare, Sparkles } from 'lucide-react';

interface ContactViewProps {
  setCurrentPage: (page: Page) => void;
}

export default function ContactView({ setCurrentPage }: ContactViewProps) {
  
  const citiesList = [
    'Bolton', 'Horwich', 'Lostock', 'Westhoughton', 'Farnworth', 'Harwood', 'Turton', 'Bury', 'Wigan', 'Central Manchester'
  ];

  return (
    <div id="contact-view-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 space-y-12">
      
      {/* Header section wrapper */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-semibold tracking-widest text-brand-rose uppercase">Locate Our Studio</span>
        <h1 className="text-4xl md:text-5xl font-serif text-brand-brown">Contact & Service Area</h1>
        <p className="text-sm text-brand-brown/70 leading-relaxed">
          Unique Bakes is based in Bolton, UK. Since our delicate buttercream arrangements cannot be sent via standard post, we offer pre-arranged collection or venue drop-offs across Greater Manchester.
        </p>
      </div>

      {/* Main information Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* Left column info items (5/12 width) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Quick contact methods box */}
          <div className="bg-white p-8 rounded-3xl border border-brand-pink/30 shadow-sm space-y-6 text-left">
            <h2 className="font-serif text-xl font-bold text-brand-brown">Direct Connection Links</h2>
            
            <div className="space-y-4">
              {/* Primary Email */}
              <div className="flex items-start space-x-3">
                <div className="p-2 rounded-xl bg-brand-pink/20 text-brand-rose mt-1">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-brand-brown/50 font-bold">Inquiries Email</span>
                  <a 
                    href="mailto:orders@uniquebakesbolton.co.uk" 
                    className="text-brand-brown hover:text-brand-rose font-medium text-sm transition-colors"
                  >
                    orders@uniquebakesbolton.co.uk
                  </a>
                </div>
              </div>

              {/* Facebook shortcut */}
              <div className="flex items-start space-x-3">
                <div className="p-2 rounded-xl bg-brand-pink/20 text-brand-rose mt-1">
                  <Facebook className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-brand-brown/50 font-bold">Facebook Page</span>
                  <a 
                    href="https://facebook.com/uniquebakesbolton" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-brand-brown hover:text-brand-rose font-medium text-sm transition-colors block"
                  >
                    facebook.com/uniquebakesbolton
                  </a>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start space-x-3">
                <div className="p-2 rounded-xl bg-brand-pink/20 text-brand-rose mt-1">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-brand-brown/50 font-bold">Pre-order Pick-up Hours</span>
                  <p className="text-brand-brown/80 text-sm">
                    Monday - Saturday: 9:00 AM - 6:00 PM<br />
                    Sunday: 10:00 AM - 4:00 PM
                  </p>
                </div>
              </div>
            </div>
            
            <div className="pt-2 border-t border-brand-pink/10">
              <button
                id="contact-quote-inquire"
                onClick={() => setCurrentPage('order')}
                className="w-full py-3 rounded-full bg-brand-rose text-white hover:bg-brand-brown text-xs font-bold uppercase tracking-widest transition-colors shadow-sm cursor-pointer"
              >
                Launch Inquiry Form
              </button>
            </div>
          </div>

          {/* Delivery Region Check list */}
          <div className="bg-[#F9ECE7] p-8 rounded-3xl border border-[#ECCBC0] space-y-4 text-left">
            <h3 className="font-serif text-lg font-bold text-brand-brown flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-brand-rose" />
              <span>Service Area Coverage</span>
            </h3>
            
            <p className="text-xs text-brand-brown/80 leading-relaxed">
              Based in <strong>Bolton</strong>, we happily support pick-ups and coordinate specialized drop-off transport across the surrounding Lancashire and Greater Manchester counties:
            </p>

            <div className="grid grid-cols-2 gap-2 pt-2">
              {citiesList.map((city, idx) => (
                <div key={idx} className="flex items-center space-x-1.5 text-xs text-brand-brown/80">
                  <span className="text-brand-rose">✦</span>
                  <span>{city}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right column map area (7/12 width) */}
        <div className="lg:col-span-7 flex flex-col space-y-4 text-left">
          <div className="bg-white p-4 rounded-3xl border border-brand-pink/30 shadow-md h-full flex flex-col justify-between">
            
            <div className="flex items-center justify-between mb-4 px-2">
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-brand-rose font-bold">Secure Local Pick-up Area</span>
                <p className="font-serif text-lg font-bold text-brand-brown">Pre-ordered Collection Point</p>
              </div>
              <span className="px-3 py-1 bg-brand-pink/30 rounded-full text-[10px] font-bold text-brand-rose uppercase">Bolton, UK</span>
            </div>

            {/* Embedded Google Map centered on Bolton, UK */}
            <div className="w-full h-[350px] md:h-[420px] rounded-2xl overflow-hidden shadow-inner border border-brand-pink/15 bg-brand-pink/5 relative">
              <iframe 
                id="contact-embed-google-map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d37895.94056070624!2d-2.463321590117462!3d53.57868046700755!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487ba63f0d4ca047%3A0x6e6e2f89c021c1f!2sBolton%2C%20UK!5e0!3m2!1sen!2sid!4v1714101010101!5m2!1sen!2sid" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Map Centered on Bolton, Greater Manchester, UK"
              />
            </div>

            <p className="text-[10px] text-brand-brown/60 leading-relaxed mt-4 px-2 italic">
              Exact pickup house address details in Bolton are disclosed privately upon order confirmation for safety and convenience. Delivery fees vary based on specific venue mileage.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
