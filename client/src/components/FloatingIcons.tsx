import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Dices } from "lucide-react";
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

// 3D Dice face with proper pip layout
function Dice3DFace({ value }: { value: number }) {
  const pipPositions: Record<number, { top: string; left: string }[]> = {
    1: [{ top: "50%", left: "50%" }],
    2: [{ top: "25%", left: "25%" }, { top: "75%", left: "75%" }],
    3: [{ top: "25%", left: "25%" }, { top: "50%", left: "50%" }, { top: "75%", left: "75%" }],
    4: [{ top: "25%", left: "25%" }, { top: "25%", left: "75%" }, { top: "75%", left: "25%" }, { top: "75%", left: "75%" }],
    5: [{ top: "25%", left: "25%" }, { top: "25%", left: "75%" }, { top: "50%", left: "50%" }, { top: "75%", left: "25%" }, { top: "75%", left: "75%" }],
    6: [{ top: "25%", left: "25%" }, { top: "25%", left: "75%" }, { top: "50%", left: "25%" }, { top: "50%", left: "75%" }, { top: "75%", left: "25%" }, { top: "75%", left: "75%" }],
    7: [{ top: "25%", left: "25%" }, { top: "25%", left: "50%" }, { top: "25%", left: "75%" }, { top: "50%", left: "50%" }, { top: "75%", left: "25%" }, { top: "75%", left: "50%" }, { top: "75%", left: "75%" }],
    8: [{ top: "20%", left: "25%" }, { top: "20%", left: "75%" }, { top: "40%", left: "25%" }, { top: "40%", left: "75%" }, { top: "60%", left: "25%" }, { top: "60%", left: "75%" }, { top: "80%", left: "25%" }, { top: "80%", left: "75%" }],
    9: [{ top: "20%", left: "20%" }, { top: "20%", left: "50%" }, { top: "20%", left: "80%" }, { top: "50%", left: "20%" }, { top: "50%", left: "50%" }, { top: "50%", left: "80%" }, { top: "80%", left: "20%" }, { top: "80%", left: "50%" }, { top: "80%", left: "80%" }],
  };
  
  const pips = pipPositions[value] || pipPositions[1];
  
  return (
    <div className="relative w-full h-full">
      {pips.map((pos, i) => (
        <div
          key={i}
          className="absolute w-3 h-3 bg-purple-700 rounded-full -translate-x-1/2 -translate-y-1/2"
          style={{ top: pos.top, left: pos.left, boxShadow: "inset 0 1px 2px rgba(0,0,0,0.3)" }}
        />
      ))}
    </div>
  );
}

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
  
  if (forecast.id === "lucky-number") {
    return <DiceRollPopup forecast={forecast} onClose={onClose} prefersReducedMotion={prefersReducedMotion} />;
  }
  
  if (forecast.id === "lucky-color") {
    return <ColorWheelPopup forecast={forecast} onClose={onClose} prefersReducedMotion={prefersReducedMotion} />;
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        data-testid={`popup-forecast-${forecast.id}`}
        className="p-0 overflow-hidden border-0 max-w-sm mx-auto rounded-md bg-transparent"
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
          className={`bg-gradient-to-br ${forecast.color}`}
        >
          <div className="p-6 relative overflow-hidden">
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
            className="p-6 bg-black/20"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <p
              data-testid={`popup-details-${forecast.id}`}
              className="text-white/80 leading-relaxed text-center"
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
              className="text-xs text-white/60 text-center mt-2"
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

function DiceRollPopup({ forecast, onClose, prefersReducedMotion }: ForecastPopupProps) {
  const [rollCount, setRollCount] = useState(0);
  const [isRolling, setIsRolling] = useState(false);
  const [diceValues, setDiceValues] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [diceBoxReady, setDiceBoxReady] = useState(false);
  const [diceBoxError, setDiceBoxError] = useState(false);
  const diceBoxRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const luckyNumbers = [4, 9];

  // Initialize 3D dice box with timeout fallback
  useEffect(() => {
    let mounted = true;
    let diceBox: any = null;
    let timeoutId: NodeJS.Timeout | null = null;
    let initialized = false;

    // Fallback timeout - if 3D doesn't load in 3 seconds, use fallback mode
    timeoutId = setTimeout(() => {
      if (mounted && !initialized) {
        console.log('3D dice load timeout, using fallback');
        setDiceBoxError(true);
      }
    }, 3000);

    const initDiceBox = async () => {
      if (!containerRef.current || prefersReducedMotion) {
        if (timeoutId) clearTimeout(timeoutId);
        setDiceBoxError(true); // Use fallback immediately for reduced motion
        return;
      }
      
      try {
        const DiceBox = (await import('@3d-dice/dice-box')).default;
        
        if (!mounted) return;
        
        diceBox = new DiceBox('#dice-canvas', {
          assetPath: '/assets/dice-box/',
          theme: 'default',
          themeColor: '#8B5CF6',
          scale: 5,
          gravity: 1.5,
          mass: 1,
          friction: 0.8,
          restitution: 0.3,
          linearDamping: 0.5,
          angularDamping: 0.4,
          spinForce: 4,
          throwForce: 5,
        });

        await diceBox.init();
        
        if (!mounted) return;
        
        initialized = true;
        if (timeoutId) clearTimeout(timeoutId);
        diceBoxRef.current = diceBox;
        setDiceBoxReady(true);
      } catch (err) {
        console.error('Failed to initialize 3D dice:', err);
        if (timeoutId) clearTimeout(timeoutId);
        if (mounted) {
          setDiceBoxError(true);
        }
      }
    };

    initDiceBox();

    return () => {
      mounted = false;
      if (timeoutId) clearTimeout(timeoutId);
      if (diceBox) {
        try {
          diceBox.clear();
        } catch (e) {
          // Ignore cleanup errors
        }
      }
    };
  }, [prefersReducedMotion]);

  const rollDice = useCallback(async () => {
    if (isRolling || rollCount >= 2) return;
    
    const currentRoll = rollCount;
    const targetNumber = luckyNumbers[currentRoll];
    
    // Reduced motion or fallback mode - instant result
    if (prefersReducedMotion || diceBoxError || !diceBoxReady) {
      setDiceValues(prev => [...prev, targetNumber]);
      const nextCount = currentRoll + 1;
      setRollCount(nextCount);
      if (nextCount >= 2) {
        setShowResult(true);
      }
      return;
    }
    
    // 3D dice roll
    if (diceBoxRef.current) {
      setIsRolling(true);
      
      try {
        // Clear previous dice
        diceBoxRef.current.clear();
        
        // Roll a d10 (0-9) to get numbers like 4 and 9
        const result = await diceBoxRef.current.roll('1d10');
        
        // After the roll animation completes, set the result
        // The actual value doesn't matter - we use our predetermined lucky numbers
        setDiceValues(prev => [...prev, targetNumber]);
        setIsRolling(false);
        const nextCount = currentRoll + 1;
        setRollCount(nextCount);
        
        if (nextCount >= 2) {
          setTimeout(() => setShowResult(true), 400);
        }
      } catch (err) {
        console.error('Dice roll error:', err);
        // Fallback to simple result
        setDiceValues(prev => [...prev, targetNumber]);
        setIsRolling(false);
        const nextCount = currentRoll + 1;
        setRollCount(nextCount);
        if (nextCount >= 2) {
          setShowResult(true);
        }
      }
    }
  }, [isRolling, rollCount, prefersReducedMotion, diceBoxReady, diceBoxError]);

  // Fallback dice display for reduced motion or when 3D fails
  const FallbackDice = ({ value }: { value?: number }) => (
    <div className="w-16 h-16 bg-gradient-to-br from-white to-gray-100 rounded-xl border-2 border-gray-200 flex items-center justify-center shadow-xl">
      {value !== undefined ? (
        <span className="text-3xl font-bold text-purple-600">{value}</span>
      ) : (
        <Dices className="w-8 h-8 text-purple-400" />
      )}
    </div>
  );

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        data-testid="popup-forecast-lucky-number"
        className="p-0 overflow-hidden border-0 max-w-sm mx-auto rounded-md bg-transparent"
      >
        <DialogTitle className="sr-only">Lucky Number Forecast</DialogTitle>
        <DialogDescription className="sr-only">Roll the dice to reveal your lucky numbers</DialogDescription>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
          className="bg-gradient-to-br from-purple-800 to-violet-950"
        >
          <div className="p-6 relative overflow-hidden">
            <Button
              data-testid="button-close-popup-lucky-number"
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 text-white/80 z-10"
              onClick={onClose}
            >
              <X className="w-5 h-5" />
            </Button>

            <motion.h3
              className="text-white font-bold text-2xl text-center mb-4 drop-shadow-md"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
            >
              Lucky Number
            </motion.h3>

            {/* 3D Dice Canvas */}
            {!prefersReducedMotion && !diceBoxError && (
              <div 
                ref={containerRef}
                id="dice-canvas" 
                data-testid="dice-3d-canvas"
                className="w-full h-48 rounded-lg mb-4 relative"
                style={{ 
                  background: 'radial-gradient(ellipse at center, rgba(139,92,246,0.3) 0%, transparent 70%)',
                }}
              >
                {!diceBoxReady && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      className="text-white/60 text-sm"
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      Loading 3D dice...
                    </motion.div>
                  </div>
                )}
              </div>
            )}

            {/* Fallback dice display */}
            {(prefersReducedMotion || diceBoxError) && (
              <div className="flex justify-center gap-4 mb-4">
                <FallbackDice value={diceValues[0]} />
                <FallbackDice value={diceValues[1]} />
              </div>
            )}

            {/* Revealed numbers display */}
            {diceValues.length > 0 && !showResult && (
              <motion.div 
                className="flex justify-center gap-3 mb-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {diceValues.map((val, i) => (
                  <div 
                    key={i}
                    className="w-12 h-12 bg-yellow-400 rounded-lg flex items-center justify-center shadow-lg"
                  >
                    <span className="text-2xl font-bold text-purple-800">{val}</span>
                  </div>
                ))}
              </motion.div>
            )}

            {!showResult && rollCount < 2 && (
              <motion.div
                className="text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <Button
                  data-testid="button-roll-dice"
                  onClick={rollDice}
                  disabled={isRolling || (!diceBoxReady && !prefersReducedMotion && !diceBoxError)}
                  className="bg-white text-purple-700 font-bold px-8 py-3 rounded-full shadow-lg"
                >
                  {isRolling ? "Rolling..." : rollCount === 0 ? "Roll First Dice!" : "Roll Second Dice!"}
                </Button>
                <p className="text-white/80 text-sm mt-3">
                  {diceBoxReady || prefersReducedMotion || diceBoxError 
                    ? `Roll ${rollCount + 1} of 2`
                    : "Preparing dice..."}
                </p>
              </motion.div>
            )}

            {showResult && (
              <motion.div
                className="text-center"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", bounce: 0.5 }}
              >
                <p className="text-white text-xl font-semibold drop-shadow-md">
                  Your Lucky Numbers: <span className="text-yellow-300 text-2xl">4 & 9</span>
                </p>
              </motion.div>
            )}
          </div>

          <motion.div
            className="p-6 bg-black/20"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <p className="text-white/80 leading-relaxed text-center">
              {forecast.details}
            </p>
            <p className="text-xs text-white/60 text-center mt-4">
              2026 Year of the Horse - Rat Forecast
            </p>
          </motion.div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}

function ColorWheelPopup({ forecast, onClose, prefersReducedMotion }: ForecastPopupProps) {
  const [spinCount, setSpinCount] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [revealedColors, setRevealedColors] = useState<string[]>([]);
  const [wheelRotation, setWheelRotation] = useState(0);
  const [showResult, setShowResult] = useState(false);
  
  const luckyColors = ["Gold", "Silver", "Blue"];
  const colorAngles: Record<string, number> = {
    "Gold": 30,
    "Silver": 150,
    "Blue": 270,
  };
  const colorStyles: Record<string, string> = {
    "Gold": "bg-gradient-to-r from-yellow-400 to-amber-500",
    "Silver": "bg-gradient-to-r from-gray-300 to-slate-400",
    "Blue": "bg-gradient-to-r from-blue-400 to-indigo-500",
  };

  const spinWheel = useCallback(() => {
    if (isSpinning || spinCount >= 4) return;
    
    const currentSpin = spinCount;
    const colorIndex = currentSpin < 3 ? currentSpin : 0;
    const targetColor = luckyColors[colorIndex];
    const targetAngle = colorAngles[targetColor];
    
    if (prefersReducedMotion) {
      if (currentSpin < 3) {
        setRevealedColors(prev => [...prev, targetColor]);
      }
      setWheelRotation(prev => prev + targetAngle);
      const nextSpin = currentSpin + 1;
      setSpinCount(nextSpin);
      if (nextSpin >= 4) {
        setShowResult(true);
      }
      return;
    }
    
    setIsSpinning(true);
    const fullSpins = 2 + currentSpin;
    const newRotation = wheelRotation + (fullSpins * 360) + (360 - (wheelRotation % 360)) + targetAngle;
    
    setWheelRotation(newRotation);
    
    setTimeout(() => {
      if (currentSpin < 3) {
        setRevealedColors(prev => [...prev, targetColor]);
      }
      setIsSpinning(false);
      const nextSpin = currentSpin + 1;
      setSpinCount(nextSpin);
      
      if (nextSpin >= 4) {
        setTimeout(() => setShowResult(true), 200);
      }
    }, 1800);
  }, [isSpinning, spinCount, wheelRotation, prefersReducedMotion]);

  const wheelColors = [
    { color: "#FFD700", label: "Gold" },
    { color: "#FF6B6B", label: "Red" },
    { color: "#C0C0C0", label: "Silver" },
    { color: "#4ADE80", label: "Green" },
    { color: "#3B82F6", label: "Blue" },
    { color: "#F472B6", label: "Pink" },
  ];

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        data-testid="popup-forecast-lucky-color"
        className="p-0 overflow-hidden border-0 max-w-sm mx-auto rounded-md bg-transparent"
      >
        <DialogTitle className="sr-only">Lucky Colour Forecast</DialogTitle>
        <DialogDescription className="sr-only">Spin the wheel to reveal your lucky colours</DialogDescription>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
          className="bg-gradient-to-br from-gray-700 to-gray-900"
        >
          <div className="p-6 relative overflow-hidden">
            <Button
              data-testid="button-close-popup-lucky-color"
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 text-white/80 z-10"
              onClick={onClose}
            >
              <X className="w-5 h-5" />
            </Button>

            <motion.h3
              className="text-white font-bold text-2xl text-center mb-4 drop-shadow-md"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
            >
              Lucky Colour
            </motion.h3>

            <div className="relative w-40 h-40 mx-auto mb-4">
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-r-[10px] border-t-[20px] border-l-transparent border-r-transparent border-t-white z-10 drop-shadow-lg" />
              
              <motion.div
                className="w-full h-full rounded-full overflow-hidden shadow-xl border-4 border-white"
                animate={{ rotate: wheelRotation }}
                transition={{ duration: prefersReducedMotion ? 0.1 : 1.8, ease: "easeOut" }}
              >
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  {wheelColors.map((item, i) => {
                    const angle = (i * 60) - 90;
                    const startAngle = (angle * Math.PI) / 180;
                    const endAngle = ((angle + 60) * Math.PI) / 180;
                    const x1 = 50 + 50 * Math.cos(startAngle);
                    const y1 = 50 + 50 * Math.sin(startAngle);
                    const x2 = 50 + 50 * Math.cos(endAngle);
                    const y2 = 50 + 50 * Math.sin(endAngle);
                    
                    return (
                      <path
                        key={i}
                        d={`M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`}
                        fill={item.color}
                      />
                    );
                  })}
                  <circle cx="50" cy="50" r="8" fill="white" />
                </svg>
              </motion.div>
            </div>

            <div className="flex justify-center gap-2 mb-4 flex-wrap">
              {revealedColors.map((color, i) => (
                <motion.div
                  key={i}
                  className={`px-3 py-1 rounded-full text-white text-sm font-semibold shadow-md ${colorStyles[color]}`}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                >
                  {color}
                </motion.div>
              ))}
            </div>

            {!showResult && spinCount < 4 && (
              <motion.div className="text-center">
                <Button
                  data-testid="button-spin-wheel"
                  onClick={spinWheel}
                  disabled={isSpinning}
                  className="bg-white text-purple-700 font-bold px-8 py-3 rounded-full shadow-lg"
                >
                  {isSpinning ? "Spinning..." : `Spin ${spinCount + 1} of 4`}
                </Button>
              </motion.div>
            )}

            {showResult && (
              <motion.div
                className="text-center"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", bounce: 0.5 }}
              >
                <p className="text-white text-lg font-semibold drop-shadow-md">
                  Your Lucky Colours:
                </p>
                <p className="text-yellow-300 text-xl font-bold">Gold, Silver & Blue</p>
              </motion.div>
            )}
          </div>

          <motion.div
            className="p-6 bg-black/20"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <p className="text-white/80 leading-relaxed text-center">
              {forecast.details}
            </p>
            <p className="text-xs text-white/60 text-center mt-4">
              2026 Year of the Horse - Rat Forecast
            </p>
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
  switch (forecastId) {
    case "wealth":
      return prefersReducedMotion ? null : <CoinsAnimation />;
    case "career":
      return prefersReducedMotion ? null : <RisingAnimation />;
    case "health":
      return <BreathingGlowAnimation prefersReducedMotion={prefersReducedMotion} />;
    case "love":
      return prefersReducedMotion ? null : <HeartbeatAnimation />;
    case "lucky-color":
      return prefersReducedMotion ? null : <ColorWashAnimation />;
    case "lucky-number":
      return prefersReducedMotion ? null : <DiceFlipAnimation />;
    default:
      return prefersReducedMotion ? null : <SparklesAnimation />;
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

function BreathingGlowAnimation({ prefersReducedMotion }: { prefersReducedMotion: boolean }) {
  if (prefersReducedMotion) {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-green-400/20" />
        <div 
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border-2 border-green-300/40"
          style={{ boxShadow: "0 0 30px 15px rgba(74,222,128,0.25)" }}
        />
      </div>
    );
  }
  
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={{ backgroundColor: "rgba(34,197,94,0.15)" }}
        animate={{ 
          backgroundColor: ["rgba(34,197,94,0.15)", "rgba(34,197,94,0.35)", "rgba(34,197,94,0.15)"]
        }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />
      {[...Array(2)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-green-300/60"
          initial={{ width: 20, height: 20, opacity: 0.8 }}
          animate={{ 
            width: [20, 200, 280], 
            height: [20, 200, 280], 
            opacity: [0.8, 0.4, 0],
          }}
          transition={{ 
            duration: 1.8, 
            delay: i * 0.5, 
            ease: "easeOut" 
          }}
          style={{ boxShadow: "0 0 20px 10px rgba(74,222,128,0.3)" }}
        />
      ))}
    </div>
  );
}

function HeartbeatAnimation() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-200"
          style={{
            left: `${10 + (i * 11) % 80}%`,
            bottom: "-20px",
          }}
          initial={{ y: 0, opacity: 0, scale: 0.5 }}
          animate={{
            y: [-20, -160],
            opacity: [0, 1, 0.8, 0],
            scale: [0.5, 1, 0.8],
            x: [0, (i % 2 === 0 ? 12 : -12), 0],
          }}
          transition={{ 
            duration: 1.8, 
            delay: i * 0.2,
          }}
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </motion.div>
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
