import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useAppStore } from '@/store/appStore';
import { QUIZ_QUESTIONS } from '@shared/mock-data';
export function FlavorFinderQuiz() {
  const isQuizOpen = useAppStore(s => s.isQuizOpen);
  const closeQuiz = useAppStore(s => s.closeQuiz);
  const setQuizAnswer = useAppStore(s => s.setQuizAnswer);
  const calculateResults = useAppStore(s => s.calculateResults);
  const openRecommendations = useAppStore(s => s.openRecommendations);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const currentQuestion = QUIZ_QUESTIONS[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100;
  const handleOptionSelect = (flavorProfileId: string) => {
    setSelectedOption(flavorProfileId);
    setQuizAnswer(currentQuestion.id, flavorProfileId);
  };
  const handleNext = () => {
    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(null);
    } else {
      calculateResults();
      openRecommendations();
    }
  };
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      closeQuiz();
      setTimeout(() => {
        setCurrentQuestionIndex(0);
        setSelectedOption(null);
      }, 300);
    }
  };
  return (
    <Dialog open={isQuizOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="bg-background/95 backdrop-blur-sm border-2 border-neon-magenta text-neon-green font-mono sm:max-w-[425px] shadow-neon-magenta">
        <DialogHeader>
          <DialogTitle className="font-retro text-2xl text-neon-magenta">Flavor Finder</DialogTitle>
          <DialogDescription className="text-neon-cyan/80">
            Answer a few questions to find your perfect coffee.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-6">
          <div className="space-y-2">
            <p className="text-sm text-neon-green/80">Question {currentQuestionIndex + 1} of {QUIZ_QUESTIONS.length}</p>
            <Progress value={progress} className="[&>*]:bg-neon-magenta" />
          </div>
          <div className="min-h-[120px]">
            <h3 className="text-lg text-neon-cyan">{currentQuestion.text}</h3>
            <div className="mt-4 space-y-2">
              {currentQuestion.options.map(option => (
                <Button
                  key={option.flavorProfileId}
                  variant="outline"
                  className={`w-full justify-start text-left h-auto py-2 border-neon-cyan/50 hover:bg-neon-cyan/10 hover:text-neon-cyan data-[selected=true]:bg-neon-cyan/20 data-[selected=true]:border-neon-cyan data-[selected=true]:text-neon-cyan`}
                  data-selected={selectedOption === option.flavorProfileId}
                  onClick={() => handleOptionSelect(option.flavorProfileId)}
                >
                  {option.text}
                </Button>
              ))}
            </div>
          </div>
          <Button
            className="w-full font-retro bg-neon-magenta text-background hover:bg-neon-magenta/80"
            disabled={!selectedOption}
            onClick={handleNext}
          >
            {currentQuestionIndex < QUIZ_QUESTIONS.length - 1 ? 'Next' : 'Find My Coffee'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}