import { motion } from "framer-motion";
import { useMemo } from "react";

interface AnimatedBackgroundProps {
  selectedAnimal: string;
}

const animalThemes: Record<string, {
  bgColor: string;
  elements: { emoji: string; count: number }[];
  particleColor: string;
}> = {
  rat: {
    bgColor: "bg-yellow-200",
    elements: [{ emoji: "🧀", count: 8 }, { emoji: "🌾", count: 6 }],
    particleColor: "bg-yellow-400",
  },
  ox: {
    bgColor: "bg-yellow-200",
    elements: [{ emoji: "🌿", count: 8 }, { emoji: "🌻", count: 6 }],
    particleColor: "bg-green-400",
  },
  tiger: {
    bgColor: "bg-yellow-200",
    elements: [{ emoji: "🎋", count: 8 }, { emoji: "🍃", count: 6 }],
    particleColor: "bg-orange-400",
  },
  rabbit: {
    bgColor: "bg-amber-600",
    elements: [{ emoji: "🥕", count: 8 }, { emoji: "🌸", count: 6 }],
    particleColor: "bg-pink-300",
  },
  dragon: {
    bgColor: "bg-yellow-200",
    elements: [{ emoji: "🔥", count: 6 }, { emoji: "☁️", count: 8 }],
    particleColor: "bg-red-400",
  },
  snake: {
    bgColor: "bg-yellow-200",
    elements: [{ emoji: "🌺", count: 8 }, { emoji: "🍀", count: 6 }],
    particleColor: "bg-emerald-400",
  },
  horse: {
    bgColor: "bg-yellow-200",
    elements: [{ emoji: "🌟", count: 8 }, { emoji: "🔥", count: 6 }],
    particleColor: "bg-red-500",
  },
  goat: {
    bgColor: "bg-amber-600",
    elements: [{ emoji: "🌼", count: 8 }, { emoji: "☁️", count: 6 }],
    particleColor: "bg-white",
  },
  monkey: {
    bgColor: "bg-yellow-200",
    elements: [{ emoji: "🍌", count: 8 }, { emoji: "🌴", count: 6 }],
    particleColor: "bg-yellow-500",
  },
  rooster: {
    bgColor: "bg-amber-600",
    elements: [{ emoji: "🌅", count: 6 }, { emoji: "🌾", count: 8 }],
    particleColor: "bg-orange-300",
  },
  dog: {
    bgColor: "bg-yellow-200",
    elements: [{ emoji: "🦴", count: 8 }, { emoji: "🐾", count: 6 }],
    particleColor: "bg-amber-400",
  },
  pig: {
    bgColor: "bg-yellow-200",
    elements: [{ emoji: "🍎", count: 8 }, { emoji: "🌸", count: 6 }],
    particleColor: "bg-pink-400",
  },
};

export default function AnimatedBackground({ selectedAnimal }: AnimatedBackgroundProps) {
  const theme = animalThemes[selectedAnimal] || animalThemes.rat;

  const floatingElements = useMemo(() => {
    const elements: { id: number; emoji: string; x: number; y: number; size: number; delay: number; duration: number }[] = [];
    let id = 0;

    theme.elements.forEach(({ emoji, count }) => {
      for (let i = 0; i < count; i++) {
        elements.push({
          id: id++,
          emoji,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: 16 + Math.random() * 24,
          delay: Math.random() * 2,
          duration: 3 + Math.random() * 4,
        });
      }
    });

    return elements;
  }, [selectedAnimal]);

  const particles = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 4 + Math.random() * 8,
      delay: Math.random() * 2,
      duration: 2 + Math.random() * 3,
    }));
  }, [selectedAnimal]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {floatingElements.map((el) => (
        <motion.div
          key={`${selectedAnimal}-${el.id}`}
          className="absolute select-none"
          style={{
            left: `${el.x}%`,
            top: `${el.y}%`,
            fontSize: el.size,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0.3, 0.6, 0.3],
            scale: [0.8, 1, 0.8],
            y: [0, -20, 0],
          }}
          transition={{
            duration: el.duration,
            delay: el.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {el.emoji}
        </motion.div>
      ))}

      {particles.map((p) => (
        <motion.div
          key={`particle-${selectedAnimal}-${p.id}`}
          className={`absolute rounded-full ${theme.particleColor} opacity-40`}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            opacity: [0.2, 0.5, 0.2],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
