import { create } from 'zustand';
import { COFFEES } from '@shared/mock-data';
import { Coffee } from '@shared/types';
type AppState = {
  selectedCoffeeId: string | null;
  isSheetOpen: boolean;
  isQuizOpen: boolean;
  isRecommendationOpen: boolean;
  isBrewGuidesOpen: boolean;
  selectedBrewGuideId: string | null;
  quizAnswers: Record<string, string>;
  quizResults: Coffee[];
  selectCoffee: (id: string) => void;
  selectCoffeeByRegion: (regionId: string) => void;
  closeSheet: () => void;
  openQuiz: () => void;
  closeQuiz: () => void;
  setQuizAnswer: (questionId: string, flavorProfileId: string) => void;
  calculateResults: () => void;
  openRecommendations: () => void;
  closeRecommendations: () => void;
  openBrewGuides: (guideId?: string) => void;
  closeBrewGuides: () => void;
  selectBrewGuide: (id: string | null) => void;
};
export const useAppStore = create<AppState>((set, get) => ({
  selectedCoffeeId: null,
  isSheetOpen: false,
  isQuizOpen: false,
  isRecommendationOpen: false,
  isBrewGuidesOpen: false,
  selectedBrewGuideId: null,
  quizAnswers: {},
  quizResults: [],
  selectCoffee: (id) => set({ selectedCoffeeId: id, isSheetOpen: true }),
  selectCoffeeByRegion: (regionId) => {
    const firstCoffeeFromRegion = COFFEES.find(c => c.regionId === regionId);
    if (firstCoffeeFromRegion) {
      set({ selectedCoffeeId: firstCoffeeFromRegion.id, isSheetOpen: true });
    }
  },
  closeSheet: () => set({ isSheetOpen: false }),
  openQuiz: () => set({ isQuizOpen: true, isRecommendationOpen: false, quizAnswers: {} }),
  closeQuiz: () => set({ isQuizOpen: false }),
  setQuizAnswer: (questionId, flavorProfileId) => set(state => ({
    quizAnswers: { ...state.quizAnswers, [questionId]: flavorProfileId }
  })),
  calculateResults: () => {
    const { quizAnswers } = get();
    const flavorCounts: Record<string, number> = {};
    Object.values(quizAnswers).forEach(flavorId => {
      flavorCounts[flavorId] = (flavorCounts[flavorId] || 0) + 1;
    });
    const sortedFlavors = Object.entries(flavorCounts).sort((a, b) => b[1] - a[1]);
    const topFlavor = sortedFlavors.length > 0 ? sortedFlavors[0][0] : null;
    if (topFlavor) {
      const results = COFFEES.filter(coffee =>
        coffee.flavorNotes.some(note => note.toLowerCase().includes(topFlavor.toLowerCase()))
      );
      set({ quizResults: results.slice(0, 3) }); // Show top 3 matches
    } else {
      set({ quizResults: [] });
    }
  },
  openRecommendations: () => set({ isRecommendationOpen: true, isQuizOpen: false }),
  closeRecommendations: () => set({ isRecommendationOpen: false }),
  openBrewGuides: (guideId) => set({
    isBrewGuidesOpen: true,
    selectedBrewGuideId: guideId || null,
  }),
  closeBrewGuides: () => set({ isBrewGuidesOpen: false, selectedBrewGuideId: null }),
  selectBrewGuide: (id) => set({ selectedBrewGuideId: id }),
}));