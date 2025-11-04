import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAppStore } from '@/store/appStore';
export function RecommendationView() {
  const isRecommendationOpen = useAppStore(s => s.isRecommendationOpen);
  const closeRecommendations = useAppStore(s => s.closeRecommendations);
  const openQuiz = useAppStore(s => s.openQuiz);
  const selectCoffee = useAppStore(s => s.selectCoffee);
  const results = useAppStore(s => s.quizResults);
  const handleSelectCoffee = (id: string) => {
    selectCoffee(id);
    closeRecommendations();
  };
  return (
    <Dialog open={isRecommendationOpen} onOpenChange={closeRecommendations}>
      <DialogContent className="bg-background/95 backdrop-blur-sm border-2 border-neon-green text-neon-cyan font-mono sm:max-w-lg shadow-neon-green">
        <DialogHeader>
          <DialogTitle className="font-retro text-2xl text-neon-green">Your Profile Results</DialogTitle>
          <DialogDescription className="text-neon-cyan/80">
            Based on your answers, we think you'll love these coffees.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 max-h-[60vh] overflow-y-auto space-y-4">
          {results.length > 0 ? (
            results.map(coffee => (
              <Card
                key={coffee.id}
                className="bg-black/50 border-neon-cyan/50 cursor-pointer hover:border-neon-cyan transition-colors"
                onClick={() => handleSelectCoffee(coffee.id)}
              >
                <CardHeader>
                  <CardTitle className="font-retro text-lg text-neon-cyan">{coffee.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-neon-green/80 mb-3">{coffee.description.substring(0, 100)}...</p>
                  <div className="flex flex-wrap gap-2">
                    {coffee.flavorNotes.map(note => (
                      <Badge key={note} variant="outline" className="border-neon-green/50 text-neon-green">{note}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <p className="text-center text-neon-magenta">No direct matches found! Try exploring the globe.</p>
          )}
        </div>
        <Button
          className="w-full font-retro bg-neon-green text-background hover:bg-neon-green/80"
          onClick={openQuiz}
        >
          Retake Quiz
        </Button>
      </DialogContent>
    </Dialog>
  );
}