import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { RetroHeader } from '@/components/RetroHeader';
import { InteractiveGlobe } from '@/components/InteractiveGlobe';
import { CoffeeDetailSheet } from '@/components/CoffeeDetailSheet';
import { FlavorFinderQuiz } from '@/components/FlavorFinderQuiz';
import { RecommendationView } from '@/components/RecommendationView';
import { BrewGuidesView } from '@/components/BrewGuidesView';
export function HomePage() {
  return (
    <AppLayout>
      <div className="relative w-screen h-screen overflow-hidden bg-black">
        <RetroHeader />
        <main className="h-full pt-16">
          <InteractiveGlobe />
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-center pointer-events-none">
            <h2 className="text-2xl md:text-4xl font-retro text-neon-cyan" style={{ textShadow: '0 0 5px #00FFFF' }}>
              EXPLORE COFFEE ORIGINS
            </h2>
            <p className="text-sm text-neon-green/80 mt-2 font-mono">
              Click a marker to discover regional varieties
            </p>
          </div>
        </main>
        <CoffeeDetailSheet />
        <FlavorFinderQuiz />
        <RecommendationView />
        <BrewGuidesView />
        <footer className="fixed bottom-2 right-4 text-xs text-neon-green/50 font-mono">
          Built with ��️ at Cloudflare
        </footer>
      </div>
    </AppLayout>
  );
}