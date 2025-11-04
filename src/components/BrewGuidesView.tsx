import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/appStore';
import { BREW_GUIDES } from '@shared/mock-data';
import * as LucideIcons from 'lucide-react';
import { BrewGuide } from '@shared/types';
const Icon = ({ name, ...props }: { name: string } & LucideIcons.LucideProps) => {
  const LucideIcon = LucideIcons[name as keyof typeof LucideIcons] as React.FC<LucideIcons.LucideProps>;
  if (!LucideIcon) return <LucideIcons.Coffee {...props} />;
  return <LucideIcon {...props} />;
};
function GuideDetails({ guide }: { guide: BrewGuide }) {
  const selectBrewGuide = useAppStore(s => s.selectBrewGuide);
  return (
    <div>
      <Button variant="ghost" onClick={() => selectBrewGuide(null)} className="mb-4 text-neon-cyan hover:text-neon-cyan hover:bg-neon-cyan/10">
        <LucideIcons.ArrowLeft className="w-4 h-4 mr-2" />
        Back to all guides
      </Button>
      <div className="flex items-center space-x-4 mb-4">
        <Icon name={guide.icon} className="w-8 h-8 text-neon-green" />
        <h3 className="font-retro text-xl text-neon-green">{guide.method}</h3>
      </div>
      <ul className="space-y-3 text-neon-cyan/90">
        {guide.steps.map((step, index) => (
          <li key={index} className="flex">
            <span className="text-neon-green/80 mr-3">{`> `}</span>
            <span>{step}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
function GuideList() {
  const selectBrewGuide = useAppStore(s => s.selectBrewGuide);
  return (
    <div className="grid grid-cols-2 gap-4">
      {BREW_GUIDES.map(guide => (
        <Button
          key={guide.id}
          variant="outline"
          className="flex flex-col items-center justify-center h-24 p-2 border-neon-cyan/50 hover:bg-neon-cyan/10 hover:border-neon-cyan group"
          onClick={() => selectBrewGuide(guide.id)}
        >
          <Icon name={guide.icon} className="w-8 h-8 text-neon-cyan group-hover:text-neon-green transition-colors" />
          <span className="mt-2 text-xs font-retro text-center text-neon-cyan group-hover:text-neon-green transition-colors">{guide.method}</span>
        </Button>
      ))}
    </div>
  );
}
export function BrewGuidesView() {
  const isBrewGuidesOpen = useAppStore(s => s.isBrewGuidesOpen);
  const closeBrewGuides = useAppStore(s => s.closeBrewGuides);
  const selectedBrewGuideId = useAppStore(s => s.selectedBrewGuideId);
  const selectedGuide = BREW_GUIDES.find(g => g.id === selectedBrewGuideId);
  return (
    <Dialog open={isBrewGuidesOpen} onOpenChange={closeBrewGuides}>
      <DialogContent className="bg-background/95 backdrop-blur-sm border-2 border-neon-green text-neon-cyan font-mono sm:max-w-lg shadow-neon-green">
        <DialogHeader>
          <DialogTitle className="font-retro text-2xl text-neon-green">Brew Guides</DialogTitle>
          <DialogDescription className="text-neon-cyan/80">
            Master the art of coffee brewing at home.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 min-h-[250px]">
          {selectedGuide ? <GuideDetails guide={selectedGuide} /> : <GuideList />}
        </div>
      </DialogContent>
    </Dialog>
  );
}