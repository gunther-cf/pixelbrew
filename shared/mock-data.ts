import type { Region, Coffee, QuizQuestion, FlavorProfile, BrewGuide } from './types';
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
    suggestedBrewMethods: ['pour-over', 'aeropress'],
  },
  {
    id: 'sidamo',
    name: 'Sidamo',
    regionId: 'ethiopia',
    description: 'Grown in the Sidamo province of Ethiopia, these beans are known for their rich body, bright and vibrant aftertaste, and notes of wine and spice.',
    flavorNotes: ['Blueberry', 'Cane Sugar', 'Lime', 'Fruity'],
    roastLevel: 'medium',
    imageUrl: '/pixel-art/sidamo.png',
    suggestedBrewMethods: ['pour-over', 'french-press'],
  },
  {
    id: 'supremo',
    name: 'Supremo',
    regionId: 'colombia',
    description: 'Colombian Supremo is the largest size of Colombian coffee beans. It is known for its classic balanced profile, with notes of caramel, chocolate, and a hint of fruit.',
    flavorNotes: ['Caramel', 'Chocolate', 'Cherry', 'Orange', 'Nutty'],
    roastLevel: 'medium',
    imageUrl: '/pixel-art/supremo.png',
    suggestedBrewMethods: ['french-press', 'drip'],
  },
  {
    id: 'bourbon',
    name: 'Bourbon Santos',
    regionId: 'brazil',
    description: 'A smooth, nutty, and low-acidity coffee from Brazil. It is often used in espresso blends for its creamy body and sweet flavor.',
    flavorNotes: ['Almond', 'Chocolate', 'Toffee', 'Nutty'],
    roastLevel: 'medium',
    imageUrl: '/pixel-art/bourbon.png',
    suggestedBrewMethods: ['espresso', 'drip'],
  },
  {
    id: 'robusta',
    name: 'Robusta',
    regionId: 'vietnam',
    description: 'Vietnamese Robusta is known for its high caffeine content and bold, rubbery flavor. It is the backbone of traditional Vietnamese iced coffee (cà phê sữa đá).',
    flavorNotes: ['Dark Chocolate', 'Tobacco', 'Rubber', 'Earthy'],
    roastLevel: 'dark',
    imageUrl: '/pixel-art/robusta.png',
    suggestedBrewMethods: ['espresso', 'drip'],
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
export const BREW_GUIDES: BrewGuide[] = [
  {
    id: 'pour-over',
    method: 'Pour Over',
    icon: 'Filter',
    steps: [
      '1. Boil water and let it cool for 30s (90-96°C).',
      '2. Place filter in dripper, rinse with hot water.',
      '3. Add 20g of medium-fine ground coffee.',
      '4. Start timer. Pour 60g of water to bloom for 30s.',
      '5. Slowly pour remaining water in circles up to 320g.',
      '6. Aim for a total brew time of 2:30 - 3:00 minutes.',
    ],
  },
  {
    id: 'french-press',
    method: 'French Press',
    icon: 'Coffee',
    steps: [
      '1. Boil water and let it cool slightly.',
      '2. Add 30g of coarse ground coffee to the press.',
      '3. Start timer. Add 500g of water and stir gently.',
      '4. Place plunger on top, but do not press down.',
      '5. Let it steep for 4 minutes.',
      '6. Slowly press the plunger all the way down. Serve.',
    ],
  },
  {
    id: 'aeropress',
    method: 'AeroPress',
    icon: 'MoveDown',
    steps: [
      '1. Insert a filter into the cap and rinse.',
      '2. Assemble AeroPress and place on a sturdy mug.',
      '3. Add 17g of fine-drip ground coffee.',
      '4. Start timer. Add water up to level 4 (220g).',
      '5. Stir for 10 seconds.',
      '6. Insert plunger and press gently for 20-30 seconds.',
    ],
  },
  {
    id: 'espresso',
    method: 'Espresso',
    icon: 'Zap',
    steps: [
      '1. Dose 18-20g of finely ground coffee into portafilter.',
      '2. Distribute and tamp the grounds evenly.',
      '3. Lock the portafilter into the machine.',
      '4. Start the shot. Aim for a 25-30 second extraction.',
      '5. You should yield about 36-40g of liquid espresso.',
      '6. Enjoy immediately or use in a milk-based drink.',
    ],
  },
  {
    id: 'drip',
    method: 'Drip Machine',
    icon: 'Plug',
    steps: [
      '1. Fill the reservoir with cold, filtered water.',
      '2. Place a paper filter in the basket.',
      '3. Add medium ground coffee (10g per 180ml water).',
      '4. Place the carafe on the warming plate.',
      '5. Turn on the machine and let it brew.',
      '6. Once finished, remove the carafe and serve.',
    ],
  },
];