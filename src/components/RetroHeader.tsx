import React from 'react';
import { Button } from '@/components/ui/button';
import { Coffee, FlaskConical, Map } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
export function RetroHeader() {
  const openQuiz = useAppStore(s => s.openQuiz);
  const openBrewGuides = useAppStore(s => s.openBrewGuides);
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 border-b-2 border-neon-green/50">
          <div className="flex items-center space-x-4">
            <h1 className="text-lg md:text-xl font-retro text-neon-green animate-glitch" style={{ animationDuration: '3s' }}>
              PixelBrew
            </h1>
          </div>
          <nav className="flex items-center space-x-2 md:space-x-4">
            <Button variant="ghost" className="font-retro text-xs md:text-sm text-neon-cyan hover:bg-neon-cyan/10 hover:text-neon-cyan">
              <Map className="w-4 h-4 mr-2" />
              Explorer
            </Button>
            <Button variant="ghost" className="font-retro text-xs md:text-sm text-neon-magenta hover:bg-neon-magenta/10 hover:text-neon-magenta" onClick={openQuiz}>
              <FlaskConical className="w-4 h-4 mr-2" />
              Flavor Finder
            </Button>
            <Button variant="ghost" className="font-retro text-xs md:text-sm text-neon-green hover:bg-neon-green/10 hover:text-neon-green" onClick={() => openBrewGuides()}>
              <Coffee className="w-4 h-4 mr-2" />
              Brew Guides
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}