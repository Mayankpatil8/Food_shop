import { FoodItem, Testimonial, GalleryImage } from './types';

export const COLORS = {
  cream: '#F1F3E0',
  sageLight: '#D2DCB6',
  sage: '#A1BC98',
  olive: '#778873',
};

export const MENU_ITEMS: FoodItem[] = [
  {
    id: '1',
    name: 'Special Maharaja Thali',
    description: '3 Sabji, Dal, Chawal, 4 Roti, Salad, Achar, Punya, and Gulab Jamun.',
    price: 150,
    image: 'images/pnr.png',
    category: 'Lunch',
    tags: ['Best Seller', 'Recommended'],
  },
  {
    id: '2',
    name: 'Crispy Samosa (2 pcs)',
    description: 'Traditional spiced potato filling in a golden crispy pastry.',
    price: 30,
    image: 'images/sam.jpg',
    category: 'Nasta',
    tags: ['Popular'],
  },
  {
    id: '3',
    name: 'Indori Poha & Jalebi',
    description: 'Classic Indori breakfast with sev, pomegranate, and hot jalebis.',
    price: 45,
    image: 'images/poha.png',
    category: 'Nasta',
    tags: ['Famous'],
  },
  {
    id: '4',
    name: 'Standard Meal Thali',
    description: '2 Sabji, Dal, Chawal, 4 Roti, Salad.',
    price: 90,
    image: 'images/meal.jpg',
    category: 'Lunch',
  },
  {
    id: '5',
    name: 'Dal Tadka & Jeera Rice',
    description: 'Home-style yellow dal with ghee tadka and fragrant cumin rice.',
    price: 110,
    image: 'images/dalrice.png',
    category: 'Dinner',
  },
  {
    id: '6',
    name: 'Paneer Butter Masala',
    description: 'Rich creamy tomato gravy with soft malai panner cubes.',
    price: 180,
    image: 'https://images.pexels.com/photos/9609835/pexels-photo-9609835.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Special',
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Rahul Sharma',
    role: 'IIT Student',
    content: "The only place in Rau where food actually tastes like home. Very consistent quality and hygienic.",
    avatar: 'https://i.pravatar.cc/150?u=rahul'
  },
  {
    id: '2',
    name: 'Anjali Gupta',
    role: 'Software Engineer',
    content: "Highly impressed with their monthly mess plan. Perfect for someone who stays away from family.",
    avatar: 'https://i.pravatar.cc/150?u=anjali'
  },
  {
    id: '3',
    name: 'Vikram Singh',
    role: 'Local Resident',
    content: "Their morning Nasta is a must-try. Samosa and Jalebi are top-notch!",
    avatar: 'https://i.pravatar.cc/150?u=vikram'
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: '1', url: 'https://images.pexels.com/photos/616483/pexels-photo-616483.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Clean Kitchen', category: 'Hygiene' },
  { id: '2', url: 'https://images.pexels.com/photos/5953503/pexels-photo-5953503.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Fresh Ingredients', category: 'Process' },
  { id: '3', url: 'https://images.pexels.com/photos/2092906/pexels-photo-2092906.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Lunch Thali', category: 'Food' },
  { id: '4', url: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Our Dining Space', category: 'Ambience' },
];
