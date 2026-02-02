import { motion } from "framer-motion";
import { zodiacAnimals, type ZodiacAnimal } from "@shared/schema";

interface ZodiacSelectorProps {
  selectedAnimal: string;
  onSelectAnimal: (animalId: string) => void;
}

export default function ZodiacSelector({ selectedAnimal, onSelectAnimal }: ZodiacSelectorProps) {
  return (
    <div className="w-full py-2 px-2 bg-gradient-to-r from-red-800/80 to-red-700/80 backdrop-blur-sm">
      <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-hide">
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
        transition-colors duration-200 shrink-0
        ${isSelected 
          ? "bg-yellow-400 text-red-900 shadow-lg" 
          : "bg-white/10 text-yellow-200 hover:bg-white/20"
        }
      `}
      whileTap={{ scale: 0.95 }}
    >
      <span className="text-xl leading-none">{animal.emoji}</span>
      <span className="text-[10px] font-medium mt-0.5 whitespace-nowrap">{animal.name}</span>
    </motion.button>
  );
}
