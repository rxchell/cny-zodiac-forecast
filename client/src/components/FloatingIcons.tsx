import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  RedPacketIcon,
  GoldIngotIcon,
  JadeLeafIcon,
  RedKnotHeartIcon,
  PaintFanIcon,
  LuckyDiceIcon,
  CoinIcon,
} from "./ZodiacIcons";
import type { ZodiacForecast } from "@shared/schema";

interface FloatingIconsProps {
  forecasts: ZodiacForecast[];
}

const iconComponents: Record<string, React.ComponentType<{ className?: string }>> = {
  "wealth": RedPacketIcon,
  "career": GoldIngotIcon,
  "health": JadeLeafIcon,
  "love": RedKnotHeartIcon,
  "lucky-color": PaintFanIcon,
  "lucky-number": LuckyDiceIcon,
};

const iconPositions = [
  { x: 15, y: 12 },
  { x: 65, y: 8 },
  { x: 10, y: 45 },
  { x: 70, y: 40 },
  { x: 35, y: 70 },
  { x: 60, y: 72 },
];

const driftVariants = [
  { x: [0, 8, -5, 3, 0], y: [0, -6, 4, -3, 0] },
  { x: [0, -6, 4, -2, 0], y: [0, 5, -4, 6, 0] },
  { x: [0, 5, -8, 4, 0], y: [0, -4, 7, -5, 0] },
  { x: [0, -4, 6, -3, 0], y: [0, 6, -5, 4, 0] },
  { x: [0, 7, -4, 5, 0], y: [0, -5, 3, -6, 0] },
  { x: [0, -5, 7, -4, 0], y: [0, 4, -6, 5, 0] },
];

export default function FloatingIcons({ forecasts }: FloatingIconsProps) {
  const [selectedForecast, setSelectedForecast] = useState<ZodiacForecast | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  return (
    <>
      <div className="relative w-full h-[400px] md:h-[450px]" data-testid="floating-icons-container">
        {forecasts.map((forecast, index) => {
          const IconComponent = iconComponents[forecast.id] || RedPacketIcon;
          const position = iconPositions[index] || iconPositions[0];
          const drift = driftVariants[index] || driftVariants[0];

          return (
            <motion.button
              key={forecast.id}
              data-testid={`floating-icon-${forecast.id}`}
              className="absolute flex flex-col items-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 focus-visible:ring-offset-2 rounded-lg p-2"
              style={{
                left: `${position.x}%`,
                top: `${position.y}%`,
                transform: "translate(-50%, -50%)",
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={prefersReducedMotion 
                ? { opacity: 1, scale: 1 }
                : { opacity: 1, scale: 1, x: drift.x, y: drift.y }
              }
              transition={prefersReducedMotion
                ? { opacity: { delay: index * 0.1, duration: 0.3 }, scale: { delay: index * 0.1, duration: 0.3 } }
                : {
                    opacity: { delay: index * 0.15, duration: 0.5 },
                    scale: { delay: index * 0.15, duration: 0.5, type: "spring" },
                    x: { duration: 8 + index, repeat: Infinity, ease: "easeInOut" },
                    y: { duration: 7 + index, repeat: Infinity, ease: "easeInOut" },
                  }
              }
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedForecast(forecast)}
            >
              <div className="w-16 h-16 md:w-20 md:h-20 drop-shadow-lg">
                <IconComponent className="w-full h-full" />
              </div>
              <span className="text-yellow-100 text-sm font-medium bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full whitespace-nowrap">
                {forecast.title}
              </span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedForecast && (
          <ForecastPopup
            forecast={selectedForecast}
            onClose={() => setSelectedForecast(null)}
            prefersReducedMotion={prefersReducedMotion}
          />
        )}
      </AnimatePresence>
    </>
  );
}

interface ForecastPopupProps {
  forecast: ZodiacForecast;
  onClose: () => void;
  prefersReducedMotion: boolean;
}

function ForecastPopup({ forecast, onClose, prefersReducedMotion }: ForecastPopupProps) {
  const IconComponent = iconComponents[forecast.id] || RedPacketIcon;

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        data-testid={`popup-forecast-${forecast.id}`}
        className="p-0 overflow-hidden border-0 max-w-sm mx-auto rounded-md"
      >
        <DialogTitle className="sr-only">{forecast.title} Forecast</DialogTitle>
        <DialogDescription className="sr-only">
          Your {forecast.title.toLowerCase()} prediction for 2026
        </DialogDescription>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
        >
          <div className={`bg-gradient-to-br ${forecast.color} p-6 relative overflow-hidden`}>
            <Button
              data-testid={`button-close-popup-${forecast.id}`}
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 text-white/80 z-10"
              onClick={onClose}
            >
              <X className="w-5 h-5" />
            </Button>

            <ThemedAnimation
              forecastId={forecast.id}
              prefersReducedMotion={prefersReducedMotion}
            />

            <motion.div
              className="w-20 h-20 mx-auto mb-4 relative z-10"
              initial={prefersReducedMotion ? {} : { rotate: -180, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: "spring", delay: 0.1, duration: 0.6 }}
            >
              <IconComponent className="w-full h-full drop-shadow-xl" />
            </motion.div>

            <motion.h3
              data-testid={`popup-title-${forecast.id}`}
              className="text-white font-bold text-2xl text-center mb-2 drop-shadow-md"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {forecast.title}
            </motion.h3>

            <motion.p
              data-testid={`popup-prediction-${forecast.id}`}
              className="text-white text-xl font-semibold text-center drop-shadow-sm"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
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
            <p
              data-testid={`popup-details-${forecast.id}`}
              className="text-muted-foreground leading-relaxed text-center"
            >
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
  );
}

interface ThemedAnimationProps {
  forecastId: string;
  prefersReducedMotion: boolean;
}

function ThemedAnimation({ forecastId, prefersReducedMotion }: ThemedAnimationProps) {
  if (prefersReducedMotion) return null;

  switch (forecastId) {
    case "wealth":
      return <CoinsAnimation />;
    case "career":
      return <RisingAnimation />;
    case "health":
      return <BreathingGlowAnimation />;
    case "love":
      return <HeartbeatAnimation />;
    case "lucky-color":
      return <ColorWashAnimation />;
    case "lucky-number":
      return <DiceFlipAnimation />;
    default:
      return <SparklesAnimation />;
  }
}

function CoinsAnimation() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${20 + (i * 10) % 60}%`,
            top: "-20px",
          }}
          initial={{ y: -20, opacity: 0, rotate: 0 }}
          animate={{
            y: [0, 150, 200],
            opacity: [0, 1, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 1.5,
            delay: i * 0.1,
            ease: "easeOut",
          }}
        >
          <CoinIcon className="w-6 h-6" />
        </motion.div>
      ))}
    </div>
  );
}

function RisingAnimation() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-8 bg-gradient-to-t from-yellow-400/60 to-transparent rounded-full"
          style={{ left: `${20 + i * 15}%`, bottom: 0 }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: -100, opacity: [0, 0.8, 0] }}
          transition={{ duration: 1.5, delay: i * 0.15 }}
        />
      ))}
    </div>
  );
}

function BreathingGlowAnimation() {
  return (
    <motion.div
      className="absolute inset-0 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0.4, 0] }}
      transition={{ duration: 2, ease: "easeInOut" }}
    >
      <div className="absolute inset-0 bg-gradient-radial from-green-300/50 via-transparent to-transparent" />
    </motion.div>
  );
}

function HeartbeatAnimation() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3 bg-pink-200 rounded-full"
          style={{
            left: `${15 + (i * 15) % 70}%`,
            top: `${30 + (i * 20) % 40}%`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0, 1.2, 0],
            opacity: [0, 0.8, 0],
            y: [-10, -30],
          }}
          transition={{ duration: 1.5, delay: i * 0.2 }}
        />
      ))}
    </div>
  );
}

function ColorWashAnimation() {
  return (
    <motion.div
      className="absolute inset-0 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0.5, 0] }}
      transition={{ duration: 1.8 }}
    >
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            "linear-gradient(45deg, rgba(244,114,182,0.4) 0%, transparent 100%)",
            "linear-gradient(90deg, rgba(167,139,250,0.4) 0%, transparent 100%)",
            "linear-gradient(135deg, rgba(96,165,250,0.4) 0%, transparent 100%)",
            "linear-gradient(180deg, rgba(52,211,153,0.4) 0%, transparent 100%)",
          ],
        }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
    </motion.div>
  );
}

function DiceFlipAnimation() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center">
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-yellow-300 font-bold text-2xl"
          style={{
            left: `${25 + i * 15}%`,
            top: "20%",
          }}
          initial={{ rotateX: 0, opacity: 0 }}
          animate={{
            rotateX: [0, 360, 720],
            opacity: [0, 1, 0],
            y: [0, 20, 40],
          }}
          transition={{ duration: 1.2, delay: i * 0.15 }}
        >
          {[8, 6, 2, 8][i]}
        </motion.div>
      ))}
    </div>
  );
}

function SparklesAnimation() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-yellow-300"
          style={{
            left: `${10 + (i * 18) % 80}%`,
            top: `${20 + (i * 15) % 60}%`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 1, delay: i * 0.15 }}
        >
          <Sparkles className="w-5 h-5" />
        </motion.div>
      ))}
    </div>
  );
}
