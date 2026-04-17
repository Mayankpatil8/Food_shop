export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'Nasta' | 'Lunch' | 'Dinner' | 'Special';
  tags?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  title: string;
  category: string;
}
