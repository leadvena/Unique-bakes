import React from 'react';
import { Page, Testimonial } from '../types';
import { motion } from 'motion/react';
import { ArrowRight, Star, Heart, Flower, Gift, Cake, MessageSquare, Sparkles, Check } from 'lucide-react';
import { TESTIMONIALS } from '../data';

interface HomeViewProps {
  setCurrentPage: (page: Page) => void;
}

export default function HomeView({ setCurrentPage }: HomeViewProps) {
  const specialties = [
    {
      id: 'spec-bouquets',
      icon: <Flower className="h-8 w-8 text-brand-rose" />,
      title: 'Cupcake Bouquets',
      description: 'Our signature product. Meticulously hand-arranged buttercream floral cupcakes mimicking premium garden bouquets—the ultimate surprise.',
      colors: 'bg-brand-pink/20 border-brand-pink/40',
      image: 'https://placehold.co/500x400/F8C8D4/3D2B2B?text=Signature+Bouquet'
    },
    {
      id: 'spec-cakes',
      icon: <Cake className="h-8 w-8 text-brand-rose" />,
      title: 'Celebration Cakes',
      description: 'Elegant custom bakes for weddings, birthdays, and baby showers. Available in towering layered custom styles or classic retro pipings.',
      colors: 'bg-[#F9ECE7] border-[#ECCBC0]',
      image: 'https://placehold.co/500x400/FDF6F0/D4748A?text=Celebration+Bakes'
    },
    {
      id: 'spec-gifts',
      icon: <Gift className="h-8 w-8 text-brand-rose" />,
      title: 'Luxury Gift Sets',
      description: 'Beautifully presented box assortments of piped floral sweets with premium ribbon wrapping and customized celebration cards.',
      colors: 'bg-brand-rose/10 border-brand-rose/20',
      image: 'https://placehold.co/500x400/D4748A/FDF6F0?text=Premium+Gift+Sets'
    }
  ];

  const occasionsList = [
    'Wedding', 'Birthday', 'Baby Shower', 'Prom', 'Eid', 'Corporate Events', 'Gifts'
  ];

  // Instagram-style layout images
  const instagramGrid = [
    { id: 'ig-1', url: 'https://placehold.co/600x600/F8C8D4/3D2B2B?text=Sweet+Roses+DM', label: 'Classic Red & Blush Cupcakes' },
    { id: 'ig-2', url: 'https://placehold.co/600x600/FDF6F0/D4748A?text=Birthday+Vibes', label: 'Vintage Lambeth Cake' },
    { id: 'ig-3', url: 'https://placehold.co/600x600/D4748A/FDF6F0?text=Luxury+Details', label: 'Buttercream Peony Closeup' },
    { id: 'ig-4', url: 'https://placehold.co/600x600/FDF6F0/3D2B2B?text=Baby+Blue+Sage', label: 'Oh Baby Shower Mini-Bouquet' },
    { id: 'ig-5', url: 'https://placehold.co/600x600/F8C8D4/D4748A?text=Eid+Crescent', label: 'Crescent Moon Golden Gift Box' },
    { id: 'ig-6', url: 'https://placehold.co/600x600/D4748A/3D2B2B?text=Piped+Hydrangea', label: 'Luxe Pastel Purple Hydrangea Cupcakes' }
  ];

  const handleCTA = (pageId: Page) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="home-view-container" className="space-y-16 md:space-y-24 pb-16">
      
      {/* 1. Full-Width Hero Section */}
      <section id="hero-section" className="relative bg-brand-pink/20 overflow-hidden py-20 lg:py-32">
        {/* Soft Decorative Elements */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-brand-rose/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-pink/30 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <span className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-brand-rose/10 border border-brand-rose/20 text-brand-rose text-xs font-semibold tracking-wider uppercase">
                <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                <span>Premium Florist-Style Baking</span>
              </span>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-brand-brown tracking-tight leading-[1.1]">
                Bouquets You Can <br />
                <span className="text-brand-rose italic underline decoration-brand-pink decoration-wavy underline-offset-8">
                  Actually Eat
                </span>
              </h1>
              
              <p className="text-brand-brown/80 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Custom cupcake bouquets & celebration cakes handcrafted in Bolton for your most special moments.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  id="hero-cta-order"
                  onClick={() => handleCTA('order')}
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-full bg-brand-rose text-white text-sm font-semibold tracking-wider uppercase shadow-lg shadow-brand-rose/20 hover:bg-brand-brown hover:shadow-brand-brown/15 transition-all text-center cursor-pointer"
                >
                  <span>Order Yours</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  id="hero-cta-gallery"
                  onClick={() => handleCTA('creations')}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-white/85 border border-brand-pink/60 text-brand-brown text-sm font-semibold tracking-wider uppercase hover:bg-white hover:text-brand-rose transition-all cursor-pointer"
                >
                  View Creations
                </button>
              </div>
            </div>

            {/* Hero Right Visual Column */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative">
                {/* Decorative Pink Ring */}
                <div className="absolute -inset-2 bg-gradient-to-tr from-brand-rose to-brand-pink rounded-3xl opacity-30 blur-lg" />
                <div className="relative bg-white p-4 rounded-3xl shadow-xl max-w-sm sm:max-w-md">
                  <img 
                    id="hero-bloom-image"
                    src="https://placehold.co/600x600/F8C8D4/3D2B2B?text=The+Original+Bolton+Bouquet" 
                    alt="A stunning cupcake bouquet in soft pink and ivory" 
                    className="w-full h-auto object-cover rounded-2xl"
                    referrerPolicy="no-referrer"
                  />
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <p className="font-serif text-brand-brown font-bold text-lg">Cupcake Rose Bouquet</p>
                      <p className="text-xs text-brand-rose font-medium tracking-wide">Piped buttercream blossom designs</p>
                    </div>
                    <span className="px-3 py-1 bg-brand-pink/30 text-brand-rose rounded-full text-xs font-bold font-serif">Bolton, UK</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Occasions Ribbon Strip */}
      <section id="occasions-strip" className="bg-brand-rose text-white py-4 shadow-sm overflow-hidden border-y-2 border-brand-pink/20">
        <div className="relative flex overflow-x-hidden">
          <div className="animate-marquee whitespace-nowrap flex space-x-12 px-4 uppercase text-xs font-semibold tracking-widest">
            {Array(4).fill(occasionsList).flat().map((occ, idx) => (
              <span key={idx} className="inline-flex items-center space-x-2">
                <span>{occ}</span>
                <span className="text-brand-pink">·</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our Specialties - 3 Cards */}
      <section id="specialties-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold tracking-widest text-brand-rose uppercase">Our Masterpieces</span>
          <h2 className="text-3xl md:text-4xl font-serif text-brand-brown">Baked Specialties We Love Piping</h2>
          <p className="text-sm text-brand-brown/70">
            Every creation is completely tailored to your favorite colors, flowers, and party style. We source only rich British butter and organic extracts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {specialties.map((spec) => (
            <div 
              id={spec.id}
              key={spec.id}
              className={`flex flex-col rounded-3xl border border-brand-pink/30 shadow-sm overflow-hidden bg-white hover:scale-[1.02] hover:shadow-md transition-all group`}
            >
              <div className="relative h-48 overflow-hidden bg-brand-pink/10">
                <img 
                  src={spec.image} 
                  alt={spec.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 p-3 rounded-2xl bg-white/90 shadow-sm">
                  {spec.icon}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-xl text-brand-brown font-bold group-hover:text-brand-rose transition-colors">{spec.title}</h3>
                  <p className="text-sm text-brand-brown/80 leading-relaxed">{spec.description}</p>
                </div>
                <button
                  id={`btn-${spec.id}`}
                  onClick={() => handleCTA('creations')}
                  className="w-full py-2.5 rounded-full bg-brand-pink/20 hover:bg-brand-rose hover:text-white text-brand-rose transition-all text-xs font-bold uppercase tracking-wider text-center cursor-pointer"
                >
                  Discover Options
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. How It Works - 3 Steps */}
      <section id="how-it-works-section" className="bg-white/80 border-y border-brand-pink/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold tracking-widest text-brand-rose uppercase">Stress-free Gifting</span>
            <h2 className="text-3xl md:text-4xl font-serif text-brand-brown">How It Works</h2>
            <p className="text-sm text-brand-brown/70">From a thoughtful message to an award-worthy centerpiece on your table.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Step 1 */}
            <div className="text-center space-y-4 relative flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-brand-pink/30 text-brand-rose flex items-center justify-center text-xl font-bold font-serif border-2 border-white shadow-sm">
                1
              </div>
              <h3 className="font-serif text-xl text-brand-brown font-semibold">Message Us</h3>
              <p className="text-sm text-brand-brown/70 max-w-xs leading-relaxed">
                Submit an inquiry via our simple quote form, drop us an email, or tap the chat button to message on Facebook. Include your preferred date and color scheme!
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center space-y-4 relative flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-brand-pink/30 text-brand-rose flex items-center justify-center text-xl font-bold font-serif border-2 border-white shadow-sm">
                2
              </div>
              <h3 className="font-serif text-xl text-brand-brown font-semibold">We Design</h3>
              <p className="text-sm text-brand-brown/70 max-w-xs leading-relaxed">
                We design buttercream petals matching your exact vision. Over a standard bouquet, our cupcakes stay deliciously fresh and completely edible!
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center space-y-4 relative flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-brand-pink/30 text-brand-rose flex items-center justify-center text-xl font-bold font-serif border-2 border-white shadow-sm">
                3
              </div>
              <h3 className="font-serif text-xl text-brand-brown font-semibold">You Celebrate</h3>
              <p className="text-sm text-brand-brown/70 max-w-xs leading-relaxed">
                Collect your gorgeous edible centerpiece box wrapped in silk ribbon from Bolton or have it delivered directly to your venue, then enjoy every floral bite!
              </p>
            </div>
          </div>

          {/* Prompt Order */}
          <div className="text-center pt-10">
            <button
              id="cta-how-it-works"
              onClick={() => handleCTA('order')}
              className="px-8 py-3 bg-brand-rose text-white text-xs tracking-wider font-semibold uppercase rounded-full hover:bg-brand-brown transition-colors cursor-pointer"
            >
              Get Started with Your Design →
            </button>
          </div>
        </div>
      </section>

      {/* 5. Instagram Style Grid */}
      <section id="instagram-grid-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold tracking-widest text-[#D4748A] uppercase">FOLLOW OUR JOURNEY</span>
          <h2 className="text-3xl md:text-4xl font-serif text-brand-brown">Freshly Piped Showcase</h2>
          <p className="text-sm text-brand-brown/70">
            Real designs sent to Bolton and Manchester families this month. Click "Order Inquiry" to customize yours.
          </p>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {instagramGrid.map((item) => (
            <div 
              id={item.id}
              key={item.id}
              className="relative rounded-2xl overflow-hidden aspect-square shadow-sm group border border-brand-pink/30 bg-white"
            >
              <img 
                src={item.url} 
                alt={item.label} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-brand-brown/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-xs text-brand-pink font-semibold uppercase tracking-widest mb-1">Unique Bakes Bolton</span>
                <p className="text-white text-base font-serif italic mb-3">{item.label}</p>
                <div className="flex items-center space-x-1.5 text-brand-pink text-xs font-medium">
                  <span>Custom Hand-Piped</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Testimonial Section */}
      <section id="testimonials-section" className="bg-brand-pink/15 py-16 border-y border-brand-pink/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold tracking-widest text-brand-rose uppercase">Love Letters</span>
            <h2 className="text-3xl md:text-4xl font-serif text-brand-brown">Verified Sweet Words</h2>
            <p className="text-sm text-brand-brown/70">Here is what our incredible local Greater Manchester clients say about our floral bakes.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div 
                id={t.id}
                key={t.id}
                className="bg-white p-8 rounded-2xl shadow-sm border border-brand-pink/20 relative space-y-4"
              >
                {/* Visual Stars */}
                <div className="flex text-amber-400">
                  {Array(t.rating).fill(null).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-brand-brown/80 font-light italic leading-relaxed text-sm">
                  "{t.text}"
                </p>
                <div className="border-t border-brand-pink/10 pt-4 flex items-center justify-between">
                  <span className="font-serif text-brand-brown font-bold text-sm block">{t.name}</span>
                  <span className="text-xs text-brand-rose uppercase tracking-wider font-semibold">{t.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Call To Action Area */}
      <section id="ready-cta-section" className="max-w-5xl mx-auto px-4">
        <div className="bg-brand-rose p-8 md:p-12 rounded-[2.5rem] text-center text-white space-y-6 shadow-xl shadow-brand-rose/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl md:text-4xl font-serif leading-tight">Create a Floral Masterpiece for Your Next Date</h2>
            <p className="text-brand-pink text-xs md:text-sm tracking-wide leading-relaxed">
              We operate exclusively by book-in reservations. Weekend slots fill up extremely rapidly! Get in touch early to avoid missing out on premium cupcake floristry.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                id="footer-bottom-order-btn"
                onClick={() => handleCTA('order')}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white text-brand-rose font-bold text-xs uppercase tracking-widest hover:bg-brand-brown hover:text-white transition-colors cursor-pointer"
              >
                Quote Inquiry Form
              </button>
              <a
                id="footer-bottom-facebook-btn"
                href="https://facebook.com/uniquebakesbolton"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-brand-brown border border-brand-pink/20 text-white font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-brand-rose transition-all flex items-center justify-center space-x-2"
              >
                <span>Message via Facebook DM</span>
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
