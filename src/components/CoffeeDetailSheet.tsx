import React from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAppStore } from '@/store/appStore';
import { COFFEES, REGIONS, BREW_GUIDES } from '@shared/mock-data';
export function CoffeeDetailSheet() {
  const selectedCoffeeId = useAppStore(s => s.selectedCoffeeId);
  const isSheetOpen = useAppStore(s => s.isSheetOpen);
  const closeSheet = useAppStore(s => s.closeSheet);
  const openBrewGuides = useAppStore(s => s.openBrewGuides);
  const coffee = COFFEES.find(c => c.id === selectedCoffeeId);
  const region = coffee ? REGIONS.find(r => r.id === coffee.regionId) : null;
  const handleBrewGuideClick = (guideId: string) => {
    closeSheet();
    // Timeout to allow sheet to close before opening dialog
    setTimeout(() => {
      openBrewGuides(guideId);
    }, 150);
  };
  return (
    <Sheet open={isSheetOpen} onOpenChange={closeSheet}>
      <SheetContent className="bg-background/90 backdrop-blur-sm border-l-2 border-neon-magenta text-neon-green font-mono w-[90vw] sm:w-[400px] sm:max-w-none">
        {coffee && region ? (
          <>
            <SheetHeader>
              <SheetTitle className="font-retro text-2xl text-neon-magenta">{coffee.name}</SheetTitle>
              <SheetDescription className="text-neon-cyan/80">
                From the lush landscapes of {region.name}.
              </SheetDescription>
            </SheetHeader>
            <div className="py-6 space-y-4">
              <div className="w-full aspect-square bg-black border-2 border-neon-cyan/50 p-2">
                <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url('https://placehold.co/256x256/000000/00FFFF/png?text=${encodeURIComponent(coffee.name)}')`, imageRendering: 'pixelated' }} />
              </div>
              <p className="text-sm leading-relaxed">{coffee.description}</p>
              <div>
                <h3 className="font-retro text-neon-cyan mb-2">Flavor Notes:</h3>
                <div className="flex flex-wrap gap-2">
                  {coffee.flavorNotes.map(note => (
                    <Badge key={note} variant="outline" className="border-neon-green/50 text-neon-green">{note}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-retro text-neon-cyan mb-2">Roast Level:</h3>
                <p className="capitalize">{coffee.roastLevel}</p>
              </div>
              {coffee.suggestedBrewMethods.length > 0 && (
                <div>
                  <h3 className="font-retro text-neon-cyan mb-2">Try Brewing With:</h3>
                  <div className="flex flex-wrap gap-2">
                    {coffee.suggestedBrewMethods.map(methodId => {
                      const guide = BREW_GUIDES.find(g => g.id === methodId);
                      if (!guide) return null;
                      return (
                        <Button
                          key={methodId}
                          variant="outline"
                          size="sm"
                          className="border-neon-magenta/50 text-neon-magenta hover:bg-neon-magenta/10 hover:text-neon-magenta"
                          onClick={() => handleBrewGuideClick(methodId)}
                        >
                          {guide.method}
                        </Button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p>Select a coffee to see details.</p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}