export type Page = 'home' | 'creations' | 'occasions' | 'order' | 'contact';

export interface GalleryItem {
  id: string;
  title: string;
  category: 'bouquets' | 'wedding' | 'birthday' | 'baby-shower' | 'eid' | 'prom';
  image: string;
  description: string;
  sizeOptions?: string[];
}

export interface OccasionItem {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  image: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
}

export interface OrderInquiry {
  fullName: string;
  email: string;
  phone?: string;
  occasionType: string;
  preferredDate: string;
  colorPreferences: string;
  message: string;
}
