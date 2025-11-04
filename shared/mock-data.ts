import type { Region, Coffee, QuizQuestion, FlavorProfile } from './types';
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
    flavorNotes: ['Lemon', 'Jasmine', 'Bergamot', 'Blueberry', 'Fruity'],
    roastLevel: 'light',
    imageUrl: '/pixel-art/yirgacheffe.png',
  },
  {
    id: 'sidamo',
    name: 'Sidamo',
    regionId: 'ethiopia',
    description: 'Grown in the Sidamo province of Ethiopia, these beans are known for their rich body, bright and vibrant aftertaste, and notes of wine and spice.',
    flavorNotes: ['Blueberry', 'Cane Sugar', 'Lime', 'Fruity'],
    roastLevel: 'medium',
    imageUrl: '/pixel-art/sidamo.png',
  },
  {
    id: 'supremo',
    name: 'Supremo',
    regionId: 'colombia',
    description: 'Colombian Supremo is the largest size of Colombian coffee beans. It is known for its classic balanced profile, with notes of caramel, chocolate, and a hint of fruit.',
    flavorNotes: ['Caramel', 'Chocolate', 'Cherry', 'Orange', 'Nutty'],
    roastLevel: 'medium',
    imageUrl: '/pixel-art/supremo.png',
  },
  {
    id: 'bourbon',
    name: 'Bourbon Santos',
    regionId: 'brazil',
    description: 'A smooth, nutty, and low-acidity coffee from Brazil. It is often used in espresso blends for its creamy body and sweet flavor.',
    flavorNotes: ['Almond', 'Chocolate', 'Toffee', 'Nutty'],
    roastLevel: 'medium',
    imageUrl: '/pixel-art/bourbon.png',
  },
  {
    id: 'robusta',
    name: 'Robusta',
    regionId: 'vietnam',
    description: 'Vietnamese Robusta is known for its high caffeine content and bold, rubbery flavor. It is the backbone of traditional Vietnamese iced coffee (cà phê sữa đá).',
    flavorNotes: ['Dark Chocolate', 'Tobacco', 'Rubber', 'Earthy'],
    roastLevel: 'dark',
    imageUrl: '/pixel-art/robusta.png',
  },
];
export const FLAVOR_PROFILES: FlavorProfile[] = [
  { id: 'fruity', name: 'Fruity & Floral', description: 'Bright, acidic, with notes of berries, citrus, and flowers.' },
  { id: 'nutty', name: 'Nutty & Chocolaty', description: 'Smooth, balanced, with notes of nuts, cocoa, and caramel.' },
  { id: 'earthy', name: 'Earthy & Spicy', description: 'Bold, rich, with notes of earth, wood, and warm spices.' },
];
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    text: 'How do you take your coffee?',
    options: [
      { text: 'Black, to taste the pure flavor.', flavorProfileId: 'fruity' },
      { text: 'With a little milk or cream.', flavorProfileId: 'nutty' },
      { text: 'As a strong, bold espresso.', flavorProfileId: 'earthy' },
    ],
  },
  {
    id: 'q2',
    text: 'What kind of chocolate do you prefer?',
    options: [
      { text: 'Fruity, like raspberry-filled dark chocolate.', flavorProfileId: 'fruity' },
      { text: 'Classic milk chocolate.', flavorProfileId: 'nutty' },
      { text: 'Intense, dark, and bitter chocolate.', flavorProfileId: 'earthy' },
    ],
  },
  {
    id: 'q3',
    text: 'Pick a morning vibe:',
    options: [
      { text: 'Bright, sunny, and energetic.', flavorProfileId: 'fruity' },
      { text: 'Cozy, warm, and comfortable.', flavorProfileId: 'nutty' },
      { text: 'Quiet, intense, and focused.', flavorProfileId: 'earthy' },
    ],
  },
];