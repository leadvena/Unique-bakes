import { GalleryItem, OccasionItem, Testimonial } from './types';

// Let's establish soft pastel colors:
// Primary pink: F8C8D4, text-brown: 3D2B2B
// Dusty rose alternative background: D4748A, and ivory light cream: FDF6F0
// Let's make the images look extremely clean and matches the layout beautifully.

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'bou-1',
    title: 'The Classic Blush Ribbon Bouquet',
    category: 'bouquets',
    image: 'https://placehold.co/600x600/F8C8D4/3D2B2B?text=Blush+Ribbon+Bouquet',
    description: 'A hand-arranged bouquet of 12 luxury vanilla cupcakes topped with exquisite buttercream roses.',
    sizeOptions: ['7 Cupcakes', '12 Cupcakes', '19 Cupcakes', '24 Cupcakes']
  },
  {
    id: 'wed-1',
    title: 'Pure Ivory Cascade Tiered Cake',
    category: 'wedding',
    image: 'https://placehold.co/600x600/FDF6F0/D4748A?text=Pure+Ivory+Cake',
    description: 'Elegant tiered buttercream cake adorned with handmade sugar floral trails.',
    sizeOptions: ['2 Tiers (50 portions)', '3 Tiers (90 portions)']
  },
  {
    id: 'bir-1',
    title: 'Vintage Rose Birthday Cake',
    category: 'birthday',
    image: 'https://placehold.co/600x600/F8C8D4/3D2B2B?text=Vintage+Rose+Cake',
    description: 'Pastel pink lambeth piping birthday cake with personalized gold script toppers.',
    sizeOptions: ['6 Inch (12 portions)', '8 Inch (24 portions)']
  },
  {
    id: 'baby-1',
    title: 'Sweet Dreams Baby Shower Display',
    category: 'baby-shower',
    image: 'https://placehold.co/600x600/FDF6F0/3D2B2B?text=Baby+Shower+Cupcakes',
    description: 'A charming assortment of vanilla and white chocolate cupcakes with soft pastel teddy toppers.',
    sizeOptions: ['12 Cupcakes', '24 Cupcakes']
  },
  {
    id: 'eid-1',
    title: 'Golden crescent Moon Bouquet',
    category: 'eid',
    image: 'https://placehold.co/600x600/D4748A/FDF6F0?text=Eid+Moon+Bouquet',
    description: 'A striking luxury cupcake bouquet in deep rose and glittering gold tones.',
    sizeOptions: ['12 Cupcakes', '19 Cupcakes']
  },
  {
    id: 'prom-1',
    title: 'Corsage & Cupcakes Prom Set',
    category: 'prom',
    image: 'https://placehold.co/600x600/F8C8D4/3D2B2B?text=Prom+Rose+Set',
    description: 'Stunning individual matching cupcakes reminiscent of high-end corsages and match corporate styles.',
    sizeOptions: ['Box of 6', 'Box of 12']
  },
  {
    id: 'bou-2',
    title: 'The Dusty Rose Grand Bouquet',
    category: 'bouquets',
    image: 'https://placehold.co/600x600/D4748A/FDF6F0?text=Grand+Dusty+Rose',
    description: 'Magnificent 24-cupcake bouquet with mixed gardenia, peony, and rose buttercream piped designs.',
    sizeOptions: ['19 Cupcakes', '24 Cupcakes', '30 Cupcakes']
  },
  {
    id: 'wed-2',
    title: 'Blossom & Briar Miniature Bouquets',
    category: 'wedding',
    image: 'https://placehold.co/600x600/F8C8D4/3D2B2B?text=Mini+Wedding+Bouquet',
    description: 'Individual mini bouquets designed as premium wedding favors for guests.',
    sizeOptions: ['Minimum order 12 units']
  },
  {
    id: 'bir-2',
    title: 'Pretty in Pink Confetti Cake',
    category: 'birthday',
    image: 'https://placehold.co/600x600/FDF6F0/D4748A?text=Confetti+Rose+Cake',
    description: 'Delicate buttercream piping with metallic pink pearls and edible gold flakes.',
    sizeOptions: ['6 Inch', '8 Inch', '10 Inch']
  },
  {
    id: 'baby-2',
    title: 'Oh Baby! Floral Cake',
    category: 'baby-shower',
    image: 'https://placehold.co/600x600/F8C8D4/3D2B2B?text=Oh+Baby+Cake',
    description: 'A whimsical towering drip cake surrounded by premium piped rose cupcakes.',
    sizeOptions: ['1 Tier + 12 matching cupcakes']
  }
];

export const OCCASIONS_DATA: OccasionItem[] = [
  {
    id: 'wedding',
    name: 'Weddings',
    description: 'Bespoke edible floral centerpieces and tiered celebration cakes tailored to your romantic theme.',
    longDescription: 'Turn your wedding dessert into a gorgeous luxury conversation piece. Our exquisite tiered cakes paired with mini rose bouquets bring the timeless beauty of fresh flowers and the delicious satisfaction of fresh gourmet sponge to your high tables in Bolton & Lancashire.',
    image: 'https://placehold.co/800x600/FDF6F0/D4748A?text=Wedding+Floral+Elegance',
    iconName: 'Heart'
  },
  {
    id: 'birthday',
    name: 'Birthdays',
    description: 'Custom Lambeth, floral, or premium piped cupcakes that make blowing out candles feel magical.',
    longDescription: 'Whether it is a milestone 30th, a sweet 16th, or a beautiful grandparent birthday, we design customized floral cupcakes and drip cakes with pristine color palettes matching their favorite blooms or setup style.',
    image: 'https://placehold.co/800x600/F8C8D4/3D2B2B?text=Birthday+Party+Magic',
    iconName: 'Cake'
  },
  {
    id: 'baby-shower',
    name: 'Baby Showers',
    description: 'Soft pastel bakes and sweet gender reveal configurations to celebrate new arrivals beautifully.',
    longDescription: 'Welcome the new bundle of joy with ultra-soft blush, pastel cream, or sage green cupcake bouquets. We create custom matching tables with adorable, premium buttercream piping that hosts will adore photographing.',
    image: 'https://placehold.co/800x600/FDF6F0/3D2B2B?text=Baby+Shower+Cuteness',
    iconName: 'Baby'
  },
  {
    id: 'prom',
    name: 'Proms & School Celebrations',
    description: 'Fashionable bakes with high-concept rose piping details mirroring glamorous gowns.',
    longDescription: 'Celebrate milestones with custom cupcakes designed around gorgeous corsages, prom dresses, and evening styles. Perfect for class gifts or stylish afterparties.',
    image: 'https://placehold.co/800x600/F8C8D4/3D2B2B?text=Glamorous+Prom+Sweets',
    iconName: 'Sparkles'
  },
  {
    id: 'eid',
    name: 'Eid & Holy Celebrations',
    description: 'Regal gold, deep teal, or pastel pink crescent arrangements for beautiful family tables.',
    longDescription: 'Elevate your Eid table or gift-giving with our signature moon bouquets and matching golden-dusted cupcake sets. Elegantly packed and wrapped with premium ribbon to present with love.',
    image: 'https://placehold.co/800x600/D4748A/FDF6F0?text=Eid+Mubarack+Celebration',
    iconName: 'Moon'
  },
  {
    id: 'events',
    name: 'Corporate & Large Events',
    description: 'On-brand colored florals and display-worthy towers that leave an unforgettable impression.',
    longDescription: 'Elevate your business launches, customer appreciation days, or galas in Bolton and Manchester. We create showtopping cupcake towers with individual bouquets styled with your brand colors.',
    image: 'https://placehold.co/800x600/FDF6F0/D4748A?text=Corporate+Luxury+Baking',
    iconName: 'Briefcase'
  },
  {
    id: 'gifts',
    name: 'Gifts & Romantic Surprises',
    description: 'Saying "I love you," "Happy Anniversary," or "Get Well Soon" in the sweetest way possible.',
    longDescription: 'Say it with roses that taste like vanilla, triple chocolate, or salted caramel. Packed with a greeting card, wrapped in cellophane and tied with luxury silk, it makes the ultimate romantic surprise or thoughtful check-in.',
    image: 'https://placehold.co/800x600/F8C8D4/3D2B2B?text=The+Ultimate+Sweet+Gift',
    iconName: 'Gift'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Eleanor H.',
    location: 'Lostock, Bolton',
    text: 'I ordered a 19-cupcake bouquet for my mother\'s 60th birthday. Everyone literally gasped when I brought it out, they thought it was actual garden roses! Absolutely delicious vanilla bean sponge too.',
    rating: 5
  },
  {
    id: 't-2',
    name: 'Safir M.',
    location: 'Deane, Bolton',
    text: 'Brilliant communication and an absolutely stunning gold-dusted chocolate cupcake set for Eid. Unique Bakes is our absolute go-to now. Extremely premium finish.',
    rating: 5
  },
  {
    id: 't-3',
    name: 'Charlotte W.',
    location: 'Horwich, Bolton',
    text: 'Our guests at the wedding baby shower could not stop taking pictures. The colors matched our pastel dusty pink balloon arch perfectly! Softest cream and so light.',
    rating: 5
  }
];
