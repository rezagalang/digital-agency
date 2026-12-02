// Types for the application
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  slug: string;
}

export interface Portfolio {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  slug: string;
  fullDescription?: string;
  technologies?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  position: string;
  company: string;
  image: string;
  text: string;
  rating: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  date: string;
  image: string;
  excerpt: string;
  content?: string;
  author?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}
