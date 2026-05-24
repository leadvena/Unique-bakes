import React, { useState, useEffect } from 'react';
import { Page, OrderInquiry } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ClipboardList, Send, Sparkles, MessageCircle, Facebook, HelpCircle, Calendar, Star } from 'lucide-react';

interface OrderViewProps {
  setCurrentPage: (page: Page) => void;
}

export default function OrderView({ setCurrentPage }: OrderViewProps) {
  // Input fields state
  const [formData, setFormData] = useState<OrderInquiry>({
    fullName: '',
    email: '',
    phone: '',
    occasionType: '',
    preferredDate: '',
    colorPreferences: '',
    message: ''
  });

  // Validation / interaction state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<OrderInquiry | null>(null);

  // Read preview/selected options from other tabs on load
  useEffect(() => {
    const selectedItem = sessionStorage.getItem('selected_inquiry_item');
    const selectedOccasion = sessionStorage.getItem('selected_inquiry_occasion');

    if (selectedItem) {
      setFormData(prev => ({
        ...prev,
        colorPreferences: `Rose & Gold (Inspired by "${selectedItem}")`,
        occasionType: selectedOccasion || 'Gifts'
      }));
      // Clear to avoid state leak
      sessionStorage.removeItem('selected_inquiry_item');
    } else if (selectedOccasion) {
      setFormData(prev => ({
        ...prev,
        occasionType: selectedOccasion
      }));
      sessionStorage.removeItem('selected_inquiry_occasion');
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear field-specific error
    if (errors[name]) {
      setErrors(prev => {
        const dup = { ...prev };
        delete dup[name];
        return dup;
      });
    }
  };

  const validateForm = (): boolean => {
    const tempErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      tempErrors.fullName = 'Full Name is required.';
    }
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.occasionType) {
      tempErrors.occasionType = 'Please select an occasion.';
    }
    if (!formData.preferredDate) {
      tempErrors.preferredDate = 'Please specify a preferred completion date.';
    } else {
      const selected = new Date(formData.preferredDate);
      const today = new Date();
      today.setHours(0,0,0,0);
      if (selected < today) {
        tempErrors.preferredDate = 'Please select a date in the future.';
      }
    }
    if (!formData.colorPreferences.trim()) {
      tempErrors.colorPreferences = 'Please describe your preferred color palette.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate luxury API response lag
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setSubmittedData(formData);
      // Clean form fields
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        occasionType: '',
        preferredDate: '',
        colorPreferences: '',
        message: ''
      });
    }, 1500);
  };

  return (
    <div id="order-inquiry-container" className="max-w-4xl mx-auto px-4 py-10 md:py-16 space-y-12">
      
      {/* Header section representation */}
      <div className="text-center space-y-4">
        <span className="text-xs font-semibold tracking-widest text-brand-rose uppercase">Custom Floral Booking</span>
        <h1 className="text-4xl md:text-5xl font-serif text-brand-brown">Request a Tailored Quote</h1>
        <p className="text-sm text-brand-brown/70 max-w-2xl mx-auto leading-relaxed">
          Tell us about your celebration! We will work together to select matching blossoms, color gradients, and tier structures that bring your vision to life.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.div 
            id="order-form-grid"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-8"
          >
            {/* Form Column - 7/12 width */}
            <div className="md:col-span-8 bg-white p-6 sm:p-10 rounded-[2.5rem] border border-brand-pink/30 shadow-md">
              <form onSubmit={handleSubmit} className="space-y-6 text-left" noValidate>
                
                {/* Full name input */}
                <div>
                  <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-brand-brown/80 mb-2">
                    Full Name <span className="text-brand-rose">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Sophia Hargreaves"
                    className={`w-full px-4 py-3 rounded-xl border bg-brand-ivory text-brand-brown text-sm focus:outline-none transition-colors ${
                      errors.fullName ? 'border-red-400 focus:border-red-500' : 'border-brand-pink/40 focus:border-brand-rose'
                    }`}
                  />
                  {errors.fullName && <p className="text-red-500 text-xs mt-1.5">{errors.fullName}</p>}
                </div>

                {/* Email address input */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-brand-brown/80 mb-2">
                      Email Address <span className="text-brand-rose">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="sophia@example.co.uk"
                      className={`w-full px-4 py-3 rounded-xl border bg-brand-ivory text-brand-brown text-sm focus:outline-none transition-colors ${
                        errors.email ? 'border-red-400 focus:border-red-500' : 'border-brand-pink/40 focus:border-brand-rose'
                      }`}
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1.5">{errors.email}</p>}
                  </div>

                  {/* Phone input */}
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-brand-brown/80 mb-2">
                      Phone Number <span className="text-brand-brown/40 text-[10px] font-normal lowercase">(optional)</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 07700 900077"
                      className="w-full px-4 py-3 rounded-xl border border-brand-pink/40 bg-brand-ivory text-brand-brown text-sm focus:outline-none focus:border-brand-rose transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Occasion dropdown select */}
                  <div>
                    <label htmlFor="occasionType" className="block text-xs font-bold uppercase tracking-wider text-brand-brown/80 mb-2">
                      Occasion Type <span className="text-brand-rose">*</span>
                    </label>
                    <select
                      id="occasionType"
                      name="occasionType"
                      value={formData.occasionType}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border bg-brand-ivory text-brand-brown text-sm focus:outline-none transition-colors appearance-none ${
                        errors.occasionType ? 'border-red-400 focus:border-red-500' : 'border-brand-pink/40 focus:border-brand-rose'
                      }`}
                    >
                      <option value="">Select an Occasion...</option>
                      <option value="Wedding">Wedding</option>
                      <option value="Birthday">Birthday Party</option>
                      <option value="Baby Shower">Baby Shower</option>
                      <option value="Prom">Prom Celebration</option>
                      <option value="Eid">Eid Mubarak</option>
                      <option value="Events">Corporate / Event Display</option>
                      <option value="Gifts">Romantic / Surprise Gift</option>
                      <option value="Other">Other Bespoke Event</option>
                    </select>
                    {errors.occasionType && <p className="text-red-500 text-xs mt-1.5">{errors.occasionType}</p>}
                  </div>

                  {/* Preferred collection date input */}
                  <div>
                    <label htmlFor="preferredDate" className="block text-xs font-bold uppercase tracking-wider text-brand-brown/80 mb-2">
                      Preferred Date <span className="text-brand-rose">*</span>
                    </label>
                    <input
                      id="preferredDate"
                      type="date"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border bg-brand-ivory text-brand-brown text-sm focus:outline-none transition-colors ${
                        errors.preferredDate ? 'border-red-400 focus:border-red-500' : 'border-brand-pink/40 focus:border-brand-rose'
                      }`}
                    />
                    {errors.preferredDate && <p className="text-red-500 text-xs mt-1.5">{errors.preferredDate}</p>}
                  </div>
                </div>

                {/* Color Preferences input */}
                <div>
                  <label htmlFor="colorPreferences" className="block text-xs font-bold uppercase tracking-wider text-brand-brown/80 mb-2">
                    Colour Palette & Flowers <span className="text-brand-rose">*</span>
                  </label>
                  <input
                    id="colorPreferences"
                    type="text"
                    name="colorPreferences"
                    value={formData.colorPreferences}
                    onChange={handleChange}
                    placeholder="e.g. Pastel pinks, ivory cream roses and a touch of dusty rose ribbons"
                    className={`w-full px-4 py-3 rounded-xl border bg-brand-ivory text-brand-brown text-sm focus:outline-none transition-colors ${
                      errors.colorPreferences ? 'border-red-400 focus:border-red-500' : 'border-brand-pink/40 focus:border-brand-rose'
                    }`}
                  />
                  <p className="text-[10px] text-brand-brown/60 mt-1">Specify whether you prefer roses, peonies, lavender sprigs, or simple mixed botanicals.</p>
                  {errors.colorPreferences && <p className="text-red-500 text-xs mt-1.5">{errors.colorPreferences}</p>}
                </div>

                {/* Special Request or message box */}
                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-brand-brown/80 mb-2">
                    Message / Special Requests <span className="text-brand-brown/40 text-[10px] font-normal lowercase">(optional)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Include bouquet size (e.g. 7, 12, or 19 cupcakes), allergy notes (we can offer gluten-free adaptations!), or venue location details."
                    className="w-full px-4 py-3 rounded-xl border border-brand-pink/40 bg-brand-ivory text-brand-brown text-sm focus:outline-none focus:border-brand-rose transition-colors resize-none"
                  />
                </div>

                {/* Submit button structure */}
                <div className="pt-2">
                  <button
                    id="order-submit-button"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-brand-rose text-white text-xs font-bold uppercase tracking-widest hover:bg-brand-brown transition-colors shadow-lg shadow-brand-rose/15 inline-flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white/80 border-t-transparent mr-2" />
                        <span>Sending Request to Kitchen...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Submit Inquiry</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Contact note specified */}
                <p className="text-[11px] text-center text-brand-brown/60 leading-relaxed italic border-t border-brand-pink/10 pt-4">
                  Note: We'll get back to you within 24 hours via Facebook or email with pricing and layout confirmations.
                </p>

              </form>
            </div>

            {/* Side Column Informational Info - 4/12 width */}
            <div className="md:col-span-4 space-y-6">
              
              {/* Quick Facebook alternative as explicitly requested */}
              <div className="bg-brand-pink/20 p-6 rounded-3xl border border-brand-pink/40 space-y-4 text-left">
                <span className="inline-block px-3 py-1 bg-brand-rose text-white text-[10px] uppercase font-bold tracking-widest rounded-full">
                  Prefer Facebook?
                </span>
                <h3 className="font-serif text-lg font-bold text-brand-brown">Orders via Facebook DM</h3>
                <p className="text-xs text-brand-brown/80 leading-relaxed">
                  We are extremely responsive over social media! Simply tap below to drop us a direct message with your photos or inspiration boards.
                </p>
                <a
                  id="alternative-fb-dm"
                  href="https://facebook.com/uniquebakesbolton"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-brand-rose hover:bg-brand-brown text-white text-xs font-bold uppercase tracking-widest transition-all inline-flex items-center justify-center space-x-2 shadow-sm"
                >
                  <Facebook className="h-4 w-4 fill-white text-brand-rose" />
                  <span>Message Rose DM</span>
                </a>
              </div>

              {/* Booking terms & checklist */}
              <div className="bg-white p-6 rounded-3xl border border-brand-pink/30 space-y-4 text-left">
                <h3 className="font-serif text-base font-bold text-brand-brown">Important Information</h3>
                <ul className="space-y-3 text-xs leading-relaxed text-brand-brown/80">
                  <li className="flex items-start space-x-2">
                    <span className="text-brand-rose font-bold block pt-0.5">✔</span>
                    <span><strong>Pre-order Minimum:</strong> Ideally 3-4 days in advance. Last minute slots are subject to cupcake space availability.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-brand-rose font-bold block pt-0.5">✔</span>
                    <span><strong>Local Pick-up:</strong> Free collection from central Bolton, Greater Manchester.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-brand-rose font-bold block pt-0.5">✔</span>
                    <span><strong>Gourmet sponge types:</strong> Choose from Vanilla Bean, Rich Swiss Chocolate, Salted Caramel, Lemon Zest, or gluten-free variations.</span>
                  </li>
                </ul>
              </div>

            </div>
          </motion.div>
        ) : (
          /* SUCCESS SCREEN with exquisite confirmation text */
          <motion.div
            id="order-success-screen"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto bg-white p-10 md:p-14 rounded-[3rem] border border-brand-pink/30 shadow-xl text-center space-y-6"
          >
            <div className="w-16 h-16 rounded-full bg-green-50 text-green-500 border border-green-200 flex items-center justify-center mx-auto shadow-sm">
              <Check className="h-8 w-8" />
            </div>

            <div className="space-y-3">
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-brand-pink/20 rounded-full text-brand-rose text-[10px] font-bold uppercase tracking-widest">
                <Sparkles className="h-3 w-3" />
                <span>Reserved for you</span>
              </span>
              <h2 className="font-serif text-3xl text-brand-brown font-bold">Inquiry Message Received!</h2>
              <p className="text-sm text-brand-brown/80 leading-relaxed max-w-lg mx-auto">
                Thank you so much, <strong className="text-brand-rose">{submittedData?.fullName}</strong>. We have securely received your customized bouquet preferences.
              </p>
            </div>

            {/* Recapped Info for pristine UX */}
            <div className="bg-brand-pink/10 p-6 rounded-2xl border border-brand-pink/20 text-left space-y-2.5 max-w-md mx-auto text-xs">
              <span className="block font-bold text-brand-rose uppercase tracking-wider mb-1 text-[10px]">
                Inquiry Summary Details:
              </span>
              <div className="flex justify-between">
                <span className="text-brand-brown/60">Selected Occasion:</span>
                <span className="font-bold text-brand-brown">{submittedData?.occasionType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-brown/60">Preferred Delivery/Pickup Date:</span>
                <span className="font-bold text-brand-brown">{submittedData?.preferredDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-brown/60">Colors & Foliage:</span>
                <span className="font-bold text-brand-brown italic truncate max-w-[200px]">{submittedData?.colorPreferences}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-brown/60">Your Contact Email:</span>
                <span className="font-bold text-brand-brown font-mono">{submittedData?.email}</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
              <button
                id="btn-back-gallery"
                onClick={() => setCurrentPage('creations')}
                className="w-full sm:w-auto px-6 py-2.5 rounded-full border border-brand-pink/60 text-brand-rose hover:bg-brand-pink/20 text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
              >
                Browse Creations
              </button>
              <button
                id="btn-new-inquiry"
                onClick={() => setIsSubmitted(false)}
                className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-brand-rose text-white hover:bg-brand-brown text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
              >
                Inquire For Another Date
              </button>
            </div>

            <p className="text-[10px] text-brand-brown/50 leading-relaxed italic">
              Our cake artist will contact you via email or SMS within 24 hours to coordinate secure payment details (Bank Transfer/PayPal) and pickup instructions.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
