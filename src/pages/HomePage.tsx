import React from 'react';
import { create } from 'zustand';
import { AppLayout } from '@/components/layout/AppLayout';
import { RetroHeader } from '@/components/RetroHeader';
import { InteractiveGlobe } from '@/components/InteractiveGlobe';
import { CoffeeDetailSheet } from '@/components/CoffeeDetailSheet';
import { COFFEES } from '@shared/mock-data';
type AppState = {
  selectedCoffeeId: string | null;
  isSheetOpen: boolean;
  selectCoffee: (id: string) => void;
  selectCoffeeByRegion: (regionId: string) => void;
  closeSheet: () => void;
};
export const useAppStore = create<AppState>((set) => ({
  selectedCoffeeId: null,
  isSheetOpen: false,
  selectCoffee: (id) => set({ selectedCoffeeId: id, isSheetOpen: true }),
  selectCoffeeByRegion: (regionId) => {
    const firstCoffeeFromRegion = COFFEES.find(c => c.regionId === regionId);
    if (firstCoffeeFromRegion) {
      set({ selectedCoffeeId: firstCoffeeFromRegion.id, isSheetOpen: true });
    }
  },
  closeSheet: () => set({ isSheetOpen: false }),
}));
export function HomePage() {
  return (
    <AppLayout>
      <div className="relative w-screen h-screen overflow-hidden bg-black">
        <RetroHeader />
        <main className="h-full pt-16">
          <InteractiveGlobe />
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-center pointer-events-none">
            <h2 className="text-2xl md:text-4xl font-retro text-neon-cyan text-shadow-neon-cyan">
              EXPLORE COFFEE ORIGINS
            </h2>
            <p className="text-sm text-neon-green/80 mt-2">
              Click a marker to discover regional varieties
            </p>
          </div>
        </main>
        <CoffeeDetailSheet />
        <footer className="fixed bottom-2 right-4 text-xs text-neon-green/50">
          Built with ❤️ at Cloudflare
        </footer>
      </div>
    </AppLayout>
  );
}