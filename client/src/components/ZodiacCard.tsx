import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Palette, Heart, Briefcase, Hash, Coins, HeartHandshake, Sparkles, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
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
  const [isOpen, setIsOpen] = useState(false);
  const [hasRevealed, setHasRevealed] = useState(false);

  const Icon = iconMap[forecast.icon] || Heart;

  const handleOpen = () => {
    if (!hasRevealed) {
      setHasRevealed(true);
    }
    setIsOpen(true);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1, duration: 0.5 }}
      >
        <Card
          data-testid={`card-forecast-${forecast.id}`}
          className="overflow-hidden cursor-pointer group rounded-md shadow-md"
          onClick={handleOpen}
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

            <Sparkles className="w-5 h-5 text-white/70" />
          </div>
        </Card>
      </motion.div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent 
          data-testid={`popup-forecast-${forecast.id}`}
          className="p-0 overflow-hidden border-0 max-w-sm mx-auto rounded-md"
        >
          <DialogTitle className="sr-only">{forecast.title} Forecast</DialogTitle>
          <DialogDescription className="sr-only">Your {forecast.title.toLowerCase()} prediction for 2026</DialogDescription>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
          >
            <div className={`bg-gradient-to-br ${forecast.color} p-6 relative`}>
              <Button
                data-testid={`button-close-popup-${forecast.id}`}
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 text-white/80"
                onClick={() => setIsOpen(false)}
              >
                <X className="w-5 h-5" />
              </Button>

              <motion.div
                className="w-20 h-20 mx-auto bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-4"
                initial={{ rotate: -180, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: "spring", delay: 0.1, duration: 0.6 }}
              >
                <Icon className="w-10 h-10 text-white" />
              </motion.div>

              <motion.h3
                data-testid={`popup-title-${forecast.id}`}
                className="text-white font-bold text-2xl text-center mb-2"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {forecast.title}
              </motion.h3>

              <motion.div
                className="flex justify-center gap-1 mb-3"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
              >
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ rotate: 0, scale: 0 }}
                    animate={{ rotate: [0, 15, -15, 0], scale: 1 }}
                    transition={{ delay: 0.3 + i * 0.05, duration: 0.4 }}
                  >
                    <Sparkles className="w-4 h-4 text-yellow-300" />
                  </motion.div>
                ))}
              </motion.div>

              <motion.p
                data-testid={`popup-prediction-${forecast.id}`}
                className="text-white text-xl font-semibold text-center"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.35 }}
              >
                {forecast.prediction}
              </motion.p>
            </div>

            <motion.div
              className="p-6 bg-card"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <p data-testid={`popup-details-${forecast.id}`} className="text-muted-foreground leading-relaxed text-center">
                {forecast.details}
              </p>
              
              <motion.div 
                className="mt-4 flex items-center justify-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <div className="flex-1 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent rounded-full opacity-50" />
              </motion.div>
              
              <motion.p 
                data-testid={`popup-year-${forecast.id}`}
                className="text-xs text-muted-foreground text-center mt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55 }}
              >
                2026 Year of the Horse - Rat Forecast
              </motion.p>
            </motion.div>
          </motion.div>
        </DialogContent>
      </Dialog>
    </>
  );
}
