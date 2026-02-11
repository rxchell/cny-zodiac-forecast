import { useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { zodiacAnimals, getZodiacForecasts, type ZodiacAnimal } from "@shared/schema";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

interface ZodiacSelectorProps {
  selectedAnimal: string;
  onSelectAnimal: (animalId: string) => void;
}

export default function ZodiacSelector({ selectedAnimal, onSelectAnimal }: ZodiacSelectorProps) {
  const [showRatings, setShowRatings] = useState<string | null>(null);

  return (
    <>
      <div className="w-full py-2 px-2 bg-gradient-to-r from-red-800/80 to-red-700/80 backdrop-blur-sm sticky top-[60px] z-30">
        <div className="flex gap-1 overflow-x-auto pb-1 zodiac-scrollbar">
          {zodiacAnimals.map((animal) => (
            <ZodiacButton
              key={animal.id}
              animal={animal}
              isSelected={selectedAnimal === animal.id}
              onClick={() => onSelectAnimal(animal.id)}
              onShowRatings={() => setShowRatings(animal.id)}
            />
          ))}
        </div>
      </div>

      {showRatings && (
        <RatingsSummaryDialog 
          animalId={showRatings} 
          onClose={() => setShowRatings(null)} 
        />
      )}
    </>
  );
}

interface ZodiacButtonProps {
  animal: ZodiacAnimal;
  isSelected: boolean;
  onClick: () => void;
  onShowRatings: () => void;
}

function ZodiacButton({ animal, isSelected, onClick, onShowRatings }: ZodiacButtonProps) {
  return (
    <div className="relative flex flex-col items-center shrink-0">
      <motion.button
        data-testid={`button-zodiac-${animal.id}`}
        onClick={onClick}
        className={`
          flex flex-col items-center justify-center min-w-[60px] px-2 py-1.5 rounded-lg
          shrink-0 hover-elevate active-elevate-2
          ${isSelected 
            ? "bg-yellow-400 text-red-900 shadow-lg" 
            : "bg-white/10 text-yellow-200"
          }
        `}
        whileTap={{ scale: 0.95 }}
      >
        <ZodiacIcon animalId={animal.id} className="w-5 h-5" />
        <span className="text-[10px] font-medium mt-0.5 whitespace-nowrap">{animal.name}</span>
      </motion.button>
      
      <motion.button
        data-testid={`button-ratings-${animal.id}`}
        onClick={(e) => {
          e.stopPropagation();
          onShowRatings();
        }}
        className={`
          absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center
          ${isSelected 
            ? "bg-red-600 text-yellow-300" 
            : "bg-yellow-500 text-red-900"
          }
          shadow-sm
        `}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Star className="w-3 h-3" />
      </motion.button>
    </div>
  );
}

interface RatingsSummaryDialogProps {
  animalId: string;
  onClose: () => void;
}

function RatingsSummaryDialog({ animalId, onClose }: RatingsSummaryDialogProps) {
  const animal = zodiacAnimals.find(a => a.id === animalId)!;
  const forecasts = getZodiacForecasts(animalId);

  const luckyColorForecast = forecasts.find(f => f.id === "lucky-color");
  const luckyNumberForecast = forecasts.find(f => f.id === "lucky-number");
  const ratingCategories = forecasts.filter(f => f.rating);

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent 
        data-testid={`popup-ratings-${animalId}`}
        className="max-w-xs bg-gradient-to-b from-red-700 to-red-800 border-2 border-yellow-500/50 p-0 overflow-hidden"
      >
        <DialogTitle className="sr-only">{animal.name} 2026 Ratings Summary</DialogTitle>
        
        <div className="p-4">
          <div className="flex items-center justify-center gap-2 mb-4">
            <ZodiacIcon animalId={animalId} className="w-8 h-8 text-yellow-400" />
            <h3 className="text-yellow-400 font-bold text-lg">{animal.name} 2026</h3>
          </div>
          
          <div className="bg-black/20 rounded-lg p-3 mb-3">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-yellow-200">Lucky Colours:</span>
              <span className="text-white font-medium">{luckyColorForecast?.prediction || animal.luckyColors.join(", ")}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-yellow-200">Lucky Numbers:</span>
              <span className="text-white font-medium">{luckyNumberForecast?.prediction || animal.luckyNumbers}</span>
            </div>
          </div>

          <div className="space-y-2">
            {ratingCategories.map((forecast) => (
              <div 
                key={forecast.id}
                className="bg-black/10 rounded-lg px-3 py-2"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-white font-medium text-sm">{forecast.title}</span>
                  <span className="text-yellow-300 text-sm tracking-wide">{forecast.rating}</span>
                </div>
                <span className="text-white/70 text-xs">{forecast.prediction}</span>
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ZodiacIcon({ animalId, className }: { animalId: string; className?: string }) {
  const iconPaths: Record<string, React.ReactNode> = {
    rat: (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <circle cx="7" cy="8" r="3"/>
        <circle cx="17" cy="8" r="3"/>
        <ellipse cx="12" cy="14" rx="8" ry="6"/>
        <circle cx="9" cy="12" r="1.5" fill="white"/>
        <circle cx="15" cy="12" r="1.5" fill="white"/>
        <ellipse cx="12" cy="16" rx="2" ry="1"/>
      </svg>
    ),
    ox: (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M4 8 L6 4 M20 8 L18 4" stroke="currentColor" strokeWidth="2" fill="none"/>
        <ellipse cx="12" cy="14" rx="8" ry="7"/>
        <ellipse cx="12" cy="17" rx="4" ry="2" fill="white" opacity="0.5"/>
      </svg>
    ),
    tiger: (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <ellipse cx="5" cy="9" rx="4" ry="3"/>
        <ellipse cx="19" cy="9" rx="4" ry="3"/>
        <ellipse cx="12" cy="14" rx="8" ry="7"/>
        <path d="M8 10 L10 14 M16 10 L14 14 M12 8 L12 12" stroke="white" strokeWidth="1.5"/>
      </svg>
    ),
    rabbit: (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <ellipse cx="8" cy="6" rx="2" ry="5"/>
        <ellipse cx="16" cy="6" rx="2" ry="5"/>
        <ellipse cx="12" cy="15" rx="7" ry="6"/>
      </svg>
    ),
    dragon: (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M6 10 L4 4 L8 8 M18 10 L20 4 L16 8"/>
        <ellipse cx="12" cy="14" rx="8" ry="7"/>
        <circle cx="9" cy="12" r="2" fill="white"/>
        <circle cx="15" cy="12" r="2" fill="white"/>
      </svg>
    ),
    snake: (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <ellipse cx="12" cy="10" rx="6" ry="5"/>
        <path d="M8 16 Q4 20 8 22 Q16 20 18 16" stroke="currentColor" strokeWidth="3" fill="none"/>
      </svg>
    ),
    horse: (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <ellipse cx="6" cy="10" rx="3" ry="4"/>
        <ellipse cx="18" cy="10" rx="3" ry="4"/>
        <ellipse cx="12" cy="14" rx="7" ry="6"/>
        <path d="M9 5 Q12 2 15 5" stroke="currentColor" strokeWidth="2" fill="none"/>
      </svg>
    ),
    goat: (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M7 8 Q5 4 4 6 M17 8 Q19 4 20 6" stroke="currentColor" strokeWidth="2" fill="none"/>
        <ellipse cx="6" cy="10" rx="3" ry="3"/>
        <ellipse cx="18" cy="10" rx="3" ry="3"/>
        <ellipse cx="12" cy="15" rx="7" ry="6"/>
      </svg>
    ),
    monkey: (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <circle cx="4" cy="12" r="3"/>
        <circle cx="20" cy="12" r="3"/>
        <ellipse cx="12" cy="14" rx="7" ry="6"/>
        <ellipse cx="12" cy="16" rx="4" ry="2" fill="white" opacity="0.5"/>
      </svg>
    ),
    rooster: (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M10 6 L12 2 L14 6 L16 3 L15 8"/>
        <ellipse cx="12" cy="14" rx="6" ry="6"/>
        <path d="M10 16 L12 20 L14 16" fill="orange"/>
      </svg>
    ),
    dog: (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <ellipse cx="5" cy="8" rx="3" ry="5"/>
        <ellipse cx="19" cy="8" rx="3" ry="5"/>
        <ellipse cx="12" cy="14" rx="7" ry="6"/>
        <ellipse cx="12" cy="16" rx="3" ry="2" fill="white" opacity="0.5"/>
      </svg>
    ),
    pig: (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <ellipse cx="5" cy="10" rx="3" ry="3"/>
        <ellipse cx="19" cy="10" rx="3" ry="3"/>
        <ellipse cx="12" cy="14" rx="8" ry="7"/>
        <ellipse cx="12" cy="16" rx="4" ry="2.5" fill="white" opacity="0.5"/>
        <circle cx="10" cy="15" r="1"/>
        <circle cx="14" cy="15" r="1"/>
      </svg>
    ),
  };

  return iconPaths[animalId] || iconPaths.rat;
}
