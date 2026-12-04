export interface HeroData {
  title: string;
  description: string;
  buttonText: string;
  image: string;
}

export interface BenefitItem {
  title: string;
  description: string;
}

export interface servicesData {
  id: string;
  title: string;
  description: string;
  image?: string;
}

export interface ProcessStep {
  id: number;
  title: string;
  description: string;
}

export interface ProcessData {
  eyebrow: string;
  title: string;
  description: string;
  steps: ProcessStep[];
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  rating: number;
  quote: string;
}

export interface TestimonialStat {
  value: string;
  label: string;
}

export interface TestimonialsData {
  eyebrow: string;
  title: string;
  description: string;
  testimonials: Testimonial[];
  stats: TestimonialStat[];
}

export interface BlogPost {
  id: string;

  day: string;
  month: string;

  category: string;

  title: string;

  image: string;

  slug: string;
}

export interface BlogData {
  eyebrow: string;

  title: string;

  description: string;

  posts: BlogPost[];
}