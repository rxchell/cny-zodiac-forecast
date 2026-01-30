import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Palette, Heart, Briefcase, Hash, Coins, HeartHandshake, ChevronDown } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { ZodiacForecast } from "@shared/schema";

const iconMap: Record<string, typeof Palette> = {
  palette: Palette,
  heart: Heart,
  briefcase: Briefcase,
  hash: Hash,
  coins: Coins,
  "heart-handshake": HeartHandshake,
};

interface ZodiacCardProps {
  forecast: ZodiacForecast;
  index: number;
}

export default function ZodiacCard({ forecast, index }: ZodiacCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [hasRevealed, setHasRevealed] = useState(false);

  const Icon = iconMap[forecast.icon] || Heart;

  const handleReveal = () => {
    if (!hasRevealed) {
      setHasRevealed(true);
    }
    setIsExpanded(!isExpanded);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <Card
        data-testid={`card-forecast-${forecast.id}`}
        className="overflow-hidden cursor-pointer group rounded-md shadow-md"
        onClick={handleReveal}
      >
        <div className={`bg-gradient-to-r ${forecast.color} p-4 flex items-center gap-4`}>
          <motion.div
            className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
            whileTap={{ scale: 0.9 }}
            animate={hasRevealed ? { rotate: [0, 10, -10, 0] } : {}}
            transition={{ duration: 0.5 }}
          >
            <Icon className="w-6 h-6 text-white" />
          </motion.div>
          
          <div className="flex-1">
            <h3 data-testid={`text-forecast-title-${forecast.id}`} className="text-white font-semibold text-lg">{forecast.title}</h3>
            <AnimatePresence mode="wait">
              {hasRevealed ? (
                <motion.p
                  key="revealed"
                  data-testid={`text-forecast-prediction-${forecast.id}`}
                  className="text-white/90 font-medium"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  {forecast.prediction}
                </motion.p>
              ) : (
                <motion.p
                  key="hidden"
                  data-testid={`text-forecast-hint-${forecast.id}`}
                  className="text-white/70 italic"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  Tap to reveal...
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown className="w-5 h-5 text-white/70" />
          </motion.div>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="p-4 bg-card">
                <p data-testid={`text-forecast-details-${forecast.id}`} className="text-muted-foreground leading-relaxed">
                  {forecast.details}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex-1 h-1 bg-gradient-to-r from-yellow-400 to-red-500 rounded-full opacity-50" />
                  <span data-testid={`text-forecast-year-${forecast.id}`} className="text-xs text-muted-foreground">2026 Forecast</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  );
}
