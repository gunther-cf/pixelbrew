import type { Region, Coffee } from './types';
export const REGIONS: Region[] = [
  { id: 'ethiopia', name: 'Ethiopia', coordinates: [1.5, 0.15, 0.5] },
  { id: 'colombia', name: 'Colombia', coordinates: [0.5, 0.08, -1.5] },
  { id: 'brazil', name: 'Brazil', coordinates: [0.0, -0.2, -1.0] },
  { id: 'vietnam', name: 'Vietnam', coordinates: [1.5, 0.2, 1.5] },
];
export const COFFEES: Coffee[] = [
  {
    id: 'yirgacheffe',
    name: 'Yirgacheffe',
    regionId: 'ethiopia',
    description: 'A world-renowned coffee from southern Ethiopia, known for its bright, floral, and citrusy notes. It is typically wet-processed, resulting in a clean and complex cup.',
    flavorNotes: ['Lemon', 'Jasmine', 'Bergamot', 'Blueberry'],
    roastLevel: 'light',
    imageUrl: '/pixel-art/yirgacheffe.png',
  },
  {
    id: 'sidamo',
    name: 'Sidamo',
    regionId: 'ethiopia',
    description: 'Grown in the Sidamo province of Ethiopia, these beans are known for their rich body, bright and vibrant aftertaste, and notes of wine and spice.',
    flavorNotes: ['Blueberry', 'Cane Sugar', 'Lime'],
    roastLevel: 'medium',
    imageUrl: '/pixel-art/sidamo.png',
  },
  {
    id: 'supremo',
    name: 'Supremo',
    regionId: 'colombia',
    description: 'Colombian Supremo is the largest size of Colombian coffee beans. It is known for its classic balanced profile, with notes of caramel, chocolate, and a hint of fruit.',
    flavorNotes: ['Caramel', 'Chocolate', 'Cherry', 'Orange'],
    roastLevel: 'medium',
    imageUrl: '/pixel-art/supremo.png',
  },
  {
    id: 'bourbon',
    name: 'Bourbon Santos',
    regionId: 'brazil',
    description: 'A smooth, nutty, and low-acidity coffee from Brazil. It is often used in espresso blends for its creamy body and sweet flavor.',
    flavorNotes: ['Almond', 'Chocolate', 'Toffee'],
    roastLevel: 'medium',
    imageUrl: '/pixel-art/bourbon.png',
  },
  {
    id: 'robusta',
    name: 'Robusta',
    regionId: 'vietnam',
    description: 'Vietnamese Robusta is known for its high caffeine content and bold, rubbery flavor. It is the backbone of traditional Vietnamese iced coffee (cà phê sữa đá).',
    flavorNotes: ['Dark Chocolate', 'Tobacco', 'Rubber'],
    roastLevel: 'dark',
    imageUrl: '/pixel-art/robusta.png',
  },
];