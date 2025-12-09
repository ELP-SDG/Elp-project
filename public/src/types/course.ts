export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';
export type ContentType = 'course' | 'tutorial' | 'paper' | 'book' | 'podcast';
export type PriceType = 'free' | 'one_time' | 'subscription';

export interface Provider {
  id: string;
  name: string;
  slug: string;
  logo: string;
}

export interface Instructor {
  id: string;
  name: string;
  avatar?: string;
  rating?: number;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  descriptionShort: string;
  descriptionFull: string;
  provider: Provider;
  contentType: ContentType;
  url: string;
  thumbnail: string;
  durationMinutes?: number;
  language: string;
  difficulty: DifficultyLevel;
  rating: number;
  ratingCount: number;
  enrollmentCount: number;
  priceInr?: number;
  priceType: PriceType;
  hasCertificate: boolean;
  publishedAt: string;
  updatedAt: string;
  instructors: Instructor[];
  categories: string[];
  tags: string[];
  syllabus?: {
    title: string;
    items: string[];
  }[];
  whatYouLearn?: string[];
  prerequisites?: string[];
  targetAudience?: string[];
}

export interface SearchFilters {
  query?: string;
  contentType?: ContentType[];
  providers?: string[];
  categories?: string[];
  priceType?: PriceType[];
  priceMin?: number;
  priceMax?: number;
  durationMin?: number;
  durationMax?: number;
  difficulty?: DifficultyLevel[];
  language?: string[];
  hasCertificate?: boolean;
  ratingMin?: number;
}
