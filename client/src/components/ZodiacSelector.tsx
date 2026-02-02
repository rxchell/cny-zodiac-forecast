import { motion } from "framer-motion";
import { zodiacAnimals, type ZodiacAnimal } from "@shared/schema";

interface ZodiacSelectorProps {
  selectedAnimal: string;
  onSelectAnimal: (animalId: string) => void;
}

export default function ZodiacSelector({ selectedAnimal, onSelectAnimal }: ZodiacSelectorProps) {
  return (
    <div className="w-full py-2 px-2 bg-gradient-to-r from-red-800/80 to-red-700/80 backdrop-blur-sm sticky top-[60px] z-30">
      <div className="flex gap-1 overflow-x-auto pb-1 zodiac-scrollbar">
        {zodiacAnimals.map((animal) => (
          <ZodiacButton
            key={animal.id}
            animal={animal}
            isSelected={selectedAnimal === animal.id}
            onClick={() => onSelectAnimal(animal.id)}
          />
        ))}
      </div>
    </div>
  );
}

interface ZodiacButtonProps {
  animal: ZodiacAnimal;
  isSelected: boolean;
  onClick: () => void;
}

function ZodiacButton({ animal, isSelected, onClick }: ZodiacButtonProps) {
  return (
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
