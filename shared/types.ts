export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
export type RoastLevel = 'light' | 'medium' | 'dark';
export interface Region {
  id: string;
  name: string;
  // x, y, z coordinates for globe placement
  coordinates: [number, number, number];
}
export interface Coffee {
  id:string;
  name: string;
  regionId: string;
  description: string;
  flavorNotes: string[];
  roastLevel: RoastLevel;
  imageUrl: string;
  suggestedBrewMethods: string[];
}
export interface FlavorProfile {
  id: string;
  name: string;
  description: string;
}
export interface QuizOption {
  text: string;
  flavorProfileId: string;
}
export interface QuizQuestion {
  id: string;
  text: string;
  options: QuizOption[];
}
export interface BrewGuide {
  id: string;
  method: string;
  steps: string[];
  icon: string; // e.g., lucide-react icon name
}