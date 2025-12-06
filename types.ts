
export interface Product {
  id: string;
  name: string;
  short_name?: string; // For navigation
  description: string;
  long_description?: string; // For the detail page
  price_rials: string;
  image_url: string; // Thumbnail/Main
  gallery: string[]; // Array of mixed media (videos/images) for the slider
  active: boolean;
  size: string;
  category: 'supplement' | 'skincare' | 'pets' | 'decor';
  benefits?: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
