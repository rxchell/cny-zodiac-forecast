import { useState, useEffect, useCallback, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import type { DailyFortune } from "@shared/schema";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Dices } from "lucide-react";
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
  TreasureChestIcon,
} from "./ZodiacIcons";
import ZodiacAnimalCarrier from "./ZodiacAnimalCarrier";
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
  selectedAnimal: string;
}

const iconComponents: Record<string, React.ComponentType<{ className?: string }>> = {
  "wealth": RedPacketIcon,
  "career": GoldIngotIcon,
  "health": JadeLeafIcon,
  "love": RedKnotHeartIcon,
  "lucky-color": PaintFanIcon,
  "lucky-number": LuckyDiceIcon,
  "daily-fortune": TreasureChestIcon,
};

// Positions along the walkways in the village
const iconPositions = [
  { x: 18, y: 18 },   // Top left - on upper path
  { x: 75, y: 15 },   // Top right - on upper path  
  { x: 12, y: 48 },   // Mid left - on middle path
  { x: 78, y: 45 },   // Mid right - on middle path
  { x: 38, y: 72 },   // Bottom center-left - on lower path
  { x: 65, y: 75 },   // Bottom center-right - on lower path
  { x: 50, y: 50 },   // Center - treasure chest
];

// Walking animation - mice walk back and forth along paths
const driftVariants = [
  { x: [0, 25, 0, -15, 0], y: [0, 3, 0, -2, 0] },     // Walk right then left
  { x: [0, -20, 0, 15, 0], y: [0, -2, 0, 3, 0] },     // Walk left then right
  { x: [0, 18, 0, -12, 0], y: [0, 5, 0, -4, 0] },     // Wander on path
  { x: [0, -15, 0, 20, 0], y: [0, -3, 0, 4, 0] },     // Wander opposite
  { x: [0, 22, 0, -18, 0], y: [0, 2, 0, -2, 0] },     // Walk along lower path
  { x: [0, -18, 0, 22, 0], y: [0, -2, 0, 3, 0] },     // Walk along lower path opposite
  { x: [0, 10, 0, -10, 0], y: [0, -5, 0, 5, 0] },     // Gentle center movement
];

export default function FloatingIcons({ forecasts, selectedAnimal }: FloatingIconsProps) {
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
              className="absolute flex flex-col items-center gap-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 focus-visible:ring-offset-2 rounded-lg p-2"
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
              <ZodiacAnimalCarrier animalId={selectedAnimal} variant={index} prefersReducedMotion={prefersReducedMotion}>
                <div className="w-10 h-10 md:w-12 md:h-12 drop-shadow-lg">
                  <IconComponent className="w-full h-full" />
                </div>
              </ZodiacAnimalCarrier>
              <span className="text-yellow-100 text-xs font-medium bg-black/30 backdrop-blur-sm px-2 py-0.5 rounded-full whitespace-nowrap mt-1">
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
            selectedAnimal={selectedAnimal}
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
  selectedAnimal?: string;
}

function ForecastPopup({ forecast, onClose, prefersReducedMotion, selectedAnimal }: ForecastPopupProps) {
  const IconComponent = iconComponents[forecast.id] || RedPacketIcon;
  
  if (forecast.id === "lucky-number") {
    return <DiceRollPopup forecast={forecast} onClose={onClose} prefersReducedMotion={prefersReducedMotion} />;
  }
  
  if (forecast.id === "lucky-color") {
    return <ColorWheelPopup forecast={forecast} onClose={onClose} prefersReducedMotion={prefersReducedMotion} />;
  }
  
  if (forecast.id === "daily-fortune") {
    return <DailyFortunePopup forecast={forecast} onClose={onClose} prefersReducedMotion={prefersReducedMotion} selectedAnimal={selectedAnimal} />;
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

            {forecast.rating && (
              <motion.div
                data-testid={`popup-rating-${forecast.id}`}
                className="text-yellow-300 text-2xl text-center mt-3 tracking-wider"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.35, type: "spring" }}
              >
                {forecast.rating}
              </motion.div>
            )}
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
              2026 Year of the Horse
            </motion.p>
          </motion.div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}

// Daily Fortune Popup - fetches and displays today's fortune
function DailyFortunePopup({ forecast, onClose, prefersReducedMotion, selectedAnimal }: ForecastPopupProps) {
  const { data: fortune, isLoading } = useQuery<DailyFortune>({
    queryKey: ["/api/daily-fortune", selectedAnimal],
    queryFn: async () => {
      const res = await fetch(`/api/daily-fortune?animal=${selectedAnimal || 'rat'}`);
      return res.json();
    },
  });

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        data-testid="popup-forecast-daily-fortune"
        className="p-0 overflow-hidden border-0 max-w-sm mx-auto rounded-md bg-transparent"
      >
        <DialogTitle className="sr-only">Daily Fortune</DialogTitle>
        <DialogDescription className="sr-only">
          Your special fortune for today
        </DialogDescription>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
          className="bg-gradient-to-br from-amber-600 to-yellow-700"
        >
          <div className="p-6 relative overflow-hidden">
            {/* Floating coins animation */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute"
                  style={{
                    left: `${10 + Math.random() * 80}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={prefersReducedMotion ? {} : {
                    y: [0, -20, 0],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 2 + Math.random(),
                    repeat: Infinity,
                    delay: Math.random() * 2,
                  }}
                >
                  <CoinIcon className="w-6 h-6" />
                </motion.div>
              ))}
            </div>

            <motion.div
              className="w-20 h-20 mx-auto mb-4 relative z-10"
              initial={prefersReducedMotion ? {} : { rotate: -180, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: "spring", delay: 0.1, duration: 0.6 }}
            >
              <TreasureChestIcon className="w-full h-full drop-shadow-xl" />
            </motion.div>

            <motion.h3
              data-testid="popup-title-daily-fortune"
              className="text-white font-bold text-2xl text-center mb-2 drop-shadow-md"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Daily Fortune
            </motion.h3>

            {isLoading ? (
              <motion.div
                className="text-center py-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="animate-spin w-8 h-8 border-4 border-white border-t-transparent rounded-full mx-auto" />
              </motion.div>
            ) : fortune ? (
              <motion.p
                data-testid="popup-prediction-daily-fortune"
                className="text-white text-lg font-semibold text-center drop-shadow-sm italic"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                "{fortune.message}"
              </motion.p>
            ) : null}
          </div>

          <motion.div
            className="p-6 bg-black/20"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, type: "spring" }}
          >
            {fortune && (
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-center">
                  <p className="text-white/70 text-xs mb-1">Lucky Item</p>
                  <p className="text-white font-bold text-sm">{fortune.luckyItem}</p>
                </div>
                <div className="text-center">
                  <p className="text-white/70 text-xs mb-1">Lucky Time</p>
                  <p className="text-white font-bold text-sm">{fortune.luckyTime}</p>
                </div>
              </div>
            )}

            <motion.div
              className="flex items-center justify-center gap-2 py-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex-1 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent rounded-full opacity-50" />
            </motion.div>

            <motion.p
              className="text-xs text-white/60 text-center mt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
            >
              A new fortune awaits you each day!
            </motion.p>
          </motion.div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}

// CSS 3D Dice Cube Component
function Dice3DCube({ 
  isRolling, 
  finalValue, 
  onRollComplete 
}: { 
  isRolling: boolean; 
  finalValue?: number; 
  onRollComplete?: () => void;
}) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const hasStartedRef = useRef(false);

  // Rotation needed to show each face (1-6 on a standard die)
  // Face positions: Front=1, Back=6, Right=2, Left=5, Top=3, Bottom=4
  const faceRotations: Record<number, { x: number; y: number }> = {
    1: { x: 0, y: 0 },       // Front face - no rotation needed
    2: { x: 0, y: -90 },     // Right face - rotate cube counter-clockwise to show right
    3: { x: -90, y: 0 },     // Top face - tilt cube forward to show top
    4: { x: 90, y: 0 },      // Bottom face - tilt cube backward to show bottom
    5: { x: 0, y: 90 },      // Left face - rotate cube clockwise to show left
    6: { x: 0, y: 180 },     // Back face - rotate cube 180° around Y to show back
  };

  useEffect(() => {
    if (isRolling && !hasStartedRef.current) {
      hasStartedRef.current = true;
      
      // Animate through several random rotations, then settle on final value
      const rotations = [
        { x: 180 + Math.random() * 180, y: 90 + Math.random() * 180 },
        { x: 360 + Math.random() * 180, y: 270 + Math.random() * 180 },
        { x: 540 + Math.random() * 180, y: 450 + Math.random() * 180 },
      ];
      
      let step = 0;
      
      const doStep = () => {
        if (step < rotations.length) {
          setRotation(rotations[step]);
          step++;
          setTimeout(doStep, 300);
        } else {
          // Final position
          const displayFace = finalValue !== undefined ? 
            (finalValue <= 6 ? finalValue : (finalValue % 6) + 1) : 4;
          const target = faceRotations[displayFace] || faceRotations[4];
          setRotation({
            x: 720 + target.x,
            y: 720 + target.y,
          });
          
          // Complete after settle animation
          setTimeout(() => {
            hasStartedRef.current = false;
            onRollComplete?.();
          }, 400);
        }
      };
      
      doStep();
    }
  }, [isRolling, finalValue, onRollComplete]);

  // Pip patterns for dice faces 1-6
  const pipPatterns: Record<number, { top: string; left: string }[]> = {
    1: [{ top: "50%", left: "50%" }],
    2: [{ top: "25%", left: "25%" }, { top: "75%", left: "75%" }],
    3: [{ top: "25%", left: "25%" }, { top: "50%", left: "50%" }, { top: "75%", left: "75%" }],
    4: [{ top: "25%", left: "25%" }, { top: "25%", left: "75%" }, { top: "75%", left: "25%" }, { top: "75%", left: "75%" }],
    5: [{ top: "25%", left: "25%" }, { top: "25%", left: "75%" }, { top: "50%", left: "50%" }, { top: "75%", left: "25%" }, { top: "75%", left: "75%" }],
    6: [{ top: "25%", left: "25%" }, { top: "25%", left: "75%" }, { top: "50%", left: "25%" }, { top: "50%", left: "75%" }, { top: "75%", left: "25%" }, { top: "75%", left: "75%" }],
  };

  const DiceFace = ({ faceNumber, transform }: { faceNumber: number; transform: string }) => (
    <div
      className="absolute w-full h-full rounded-lg flex items-center justify-center"
      style={{
        transform,
        backfaceVisibility: "hidden",
        background: "linear-gradient(135deg, #ffffff 0%, #e5e7eb 100%)",
        boxShadow: "inset 0 2px 10px rgba(0,0,0,0.1), inset 0 -2px 10px rgba(255,255,255,0.5)",
        border: "2px solid #d1d5db",
      }}
    >
      {pipPatterns[faceNumber]?.map((pos, i) => (
        <div
          key={i}
          className="absolute w-3 h-3 rounded-full bg-purple-600"
          style={{
            top: pos.top,
            left: pos.left,
            transform: "translate(-50%, -50%)",
            boxShadow: "0 1px 2px rgba(0,0,0,0.3)",
          }}
        />
      ))}
    </div>
  );

  return (
    <div 
      className="w-20 h-20 relative"
      style={{ perspective: "400px" }}
    >
      <div
        className="w-full h-full relative"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transition: isRolling ? "transform 0.25s ease-out" : "transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }}
      >
        {/* Front - 1 */}
        <DiceFace faceNumber={1} transform="translateZ(40px)" />
        {/* Back - 6 */}
        <DiceFace faceNumber={6} transform="rotateY(180deg) translateZ(40px)" />
        {/* Right - 2 */}
        <DiceFace faceNumber={2} transform="rotateY(90deg) translateZ(40px)" />
        {/* Left - 5 */}
        <DiceFace faceNumber={5} transform="rotateY(-90deg) translateZ(40px)" />
        {/* Top - 3 */}
        <DiceFace faceNumber={3} transform="rotateX(90deg) translateZ(40px)" />
        {/* Bottom - 4 */}
        <DiceFace faceNumber={4} transform="rotateX(-90deg) translateZ(40px)" />
      </div>
      
      {/* Shadow beneath dice */}
      <div
        className="absolute bottom-0 left-1/2 w-16 h-4 rounded-full bg-black/20 blur-sm"
        style={{
          transform: "translateX(-50%) translateY(30px)",
        }}
      />
    </div>
  );
}

// Number roller for numbers > 6
function NumberRoller({ 
  isRolling, 
  finalValue, 
  onRollComplete 
}: { 
  isRolling: boolean; 
  finalValue: number; 
  onRollComplete?: () => void;
}) {
  const [displayValue, setDisplayValue] = useState<number | null>(null);
  const hasStartedRef = useRef(false);

  useEffect(() => {
    if (isRolling && !hasStartedRef.current) {
      hasStartedRef.current = true;
      let count = 0;
      const maxCount = 15;
      
      const interval = setInterval(() => {
        setDisplayValue(Math.floor(Math.random() * 9) + 1);
        count++;
        if (count >= maxCount) {
          clearInterval(interval);
          setDisplayValue(finalValue);
          setTimeout(() => {
            onRollComplete?.();
          }, 200);
        }
      }, 80);
      
      return () => clearInterval(interval);
    }
  }, [isRolling, finalValue, onRollComplete]);

  useEffect(() => {
    if (!isRolling) {
      hasStartedRef.current = false;
    }
  }, [isRolling]);

  return (
    <motion.div 
      className="w-20 h-20 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl border-4 border-yellow-300 flex items-center justify-center shadow-xl relative overflow-hidden"
      animate={isRolling ? { scale: [1, 1.05, 1] } : {}}
      transition={{ duration: 0.15, repeat: isRolling ? Infinity : 0 }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent h-1/2" />
      <motion.span 
        className="text-4xl font-bold text-white drop-shadow-lg"
        animate={isRolling ? { y: [-5, 5, -5] } : {}}
        transition={{ duration: 0.1, repeat: isRolling ? Infinity : 0 }}
      >
        {displayValue ?? "?"}
      </motion.span>
    </motion.div>
  );
}

function DiceRollPopup({ forecast, onClose, prefersReducedMotion }: ForecastPopupProps) {
  const [rollCount, setRollCount] = useState(0);
  const [isRolling, setIsRolling] = useState(false);
  const [currentDiceRolling, setCurrentDiceRolling] = useState<number | null>(null);
  const [diceValues, setDiceValues] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  
  // Parse lucky numbers from prediction (e.g., "4 & 9" or "1, 3 & 7")
  const luckyNumbers = forecast.prediction
    .replace(/&/g, ',')
    .split(',')
    .map(s => parseInt(s.trim(), 10))
    .filter(n => !isNaN(n));
  
  const maxRolls = luckyNumbers.length;

  const rollDice = useCallback(() => {
    if (isRolling || rollCount >= maxRolls) return;
    
    const currentRoll = rollCount;
    const targetNumber = luckyNumbers[currentRoll];
    
    if (prefersReducedMotion) {
      setDiceValues(prev => [...prev, targetNumber]);
      const nextCount = currentRoll + 1;
      setRollCount(nextCount);
      if (nextCount >= maxRolls) {
        setShowResult(true);
      }
      return;
    }
    
    setIsRolling(true);
    setCurrentDiceRolling(currentRoll);
  }, [isRolling, rollCount, prefersReducedMotion, maxRolls, luckyNumbers]);

  const handleRollComplete = useCallback(() => {
    const currentRoll = rollCount;
    const targetNumber = luckyNumbers[currentRoll];
    
    setDiceValues(prev => [...prev, targetNumber]);
    setIsRolling(false);
    setCurrentDiceRolling(null);
    const nextCount = currentRoll + 1;
    setRollCount(nextCount);
    
    if (nextCount >= maxRolls) {
      setTimeout(() => setShowResult(true), 400);
    }
  }, [rollCount, maxRolls, luckyNumbers]);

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
            <motion.h3
              className="text-white font-bold text-2xl text-center mb-4 drop-shadow-md"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
            >
              Lucky Number
            </motion.h3>

            {/* Dice/Roller Display */}
            <div 
              data-testid="dice-3d-container"
              className="flex justify-center gap-4 mb-6 py-4 flex-wrap"
              style={{ 
                background: 'radial-gradient(ellipse at center, rgba(139,92,246,0.3) 0%, transparent 70%)',
              }}
            >
              {luckyNumbers.map((num, index) => (
                <div key={index} className="relative">
                  {!prefersReducedMotion ? (
                    num <= 6 ? (
                      <Dice3DCube 
                        isRolling={currentDiceRolling === index}
                        finalValue={num}
                        onRollComplete={currentDiceRolling === index ? handleRollComplete : undefined}
                      />
                    ) : (
                      <NumberRoller
                        isRolling={currentDiceRolling === index}
                        finalValue={num}
                        onRollComplete={currentDiceRolling === index ? handleRollComplete : undefined}
                      />
                    )
                  ) : (
                    <div className={`w-20 h-20 rounded-xl border-2 flex items-center justify-center shadow-xl ${
                      num <= 6 
                        ? "bg-gradient-to-br from-white to-gray-100 border-gray-200" 
                        : "bg-gradient-to-br from-amber-400 to-orange-500 border-yellow-300"
                    }`}>
                      {diceValues[index] !== undefined ? (
                        <span className={`text-3xl font-bold ${num <= 6 ? "text-purple-600" : "text-white"}`}>
                          {diceValues[index]}
                        </span>
                      ) : (
                        <Dices className={`w-10 h-10 ${num <= 6 ? "text-purple-400" : "text-white/70"}`} />
                      )}
                    </div>
                  )}
                  {diceValues[index] !== undefined && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center shadow-lg"
                    >
                      <span className="text-xl font-bold text-purple-800">{diceValues[index]}</span>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>

            {/* Spacer for result badges */}
            {diceValues.length > 0 && !showResult && (
              <div className="h-4" />
            )}

            {!showResult && rollCount < maxRolls && (
              <motion.div
                className="text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <Button
                  data-testid="button-roll-dice"
                  onClick={rollDice}
                  disabled={isRolling}
                  className="bg-white text-purple-700 font-bold px-8 py-3 rounded-full shadow-lg"
                >
                  {isRolling ? "Rolling..." : `Roll ${rollCount + 1} of ${maxRolls}`}
                </Button>
                <p className="text-white/80 text-sm mt-3">
                  Roll {rollCount + 1} of {maxRolls}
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
                  Your Lucky Numbers: <span className="text-yellow-300 text-2xl">
                    {luckyNumbers.length === 1 
                      ? luckyNumbers[0].toString()
                      : luckyNumbers.length === 2
                        ? `${luckyNumbers[0]} & ${luckyNumbers[1]}`
                        : `${luckyNumbers.slice(0, -1).join(", ")} & ${luckyNumbers[luckyNumbers.length - 1]}`}
                  </span>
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
              2026 Year of the Horse
            </p>
          </motion.div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}

// Color definitions for all possible lucky colors
const allColorStyles: Record<string, { hex: string; gradient: string }> = {
  "Blue": { hex: "#3B82F6", gradient: "bg-gradient-to-r from-blue-400 to-indigo-500" },
  "Black": { hex: "#1F2937", gradient: "bg-gradient-to-r from-gray-800 to-gray-900" },
  "Brown": { hex: "#92400E", gradient: "bg-gradient-to-r from-amber-700 to-amber-900" },
  "Olive": { hex: "#65A30D", gradient: "bg-gradient-to-r from-lime-600 to-olive-700" },
  "Red": { hex: "#DC2626", gradient: "bg-gradient-to-r from-red-500 to-red-700" },
  "Light Green": { hex: "#86EFAC", gradient: "bg-gradient-to-r from-green-300 to-emerald-400" },
  "Pastels": { hex: "#FBCFE8", gradient: "bg-gradient-to-r from-pink-200 to-purple-200" },
  "Gold": { hex: "#FFD700", gradient: "bg-gradient-to-r from-yellow-400 to-amber-500" },
  "Silver": { hex: "#C0C0C0", gradient: "bg-gradient-to-r from-gray-300 to-slate-400" },
  "Green": { hex: "#22C55E", gradient: "bg-gradient-to-r from-green-500 to-emerald-600" },
  "Yellow": { hex: "#FACC15", gradient: "bg-gradient-to-r from-yellow-300 to-yellow-500" },
  "White": { hex: "#F9FAFB", gradient: "bg-gradient-to-r from-gray-50 to-white" },
};

function ColorWheelPopup({ forecast, onClose, prefersReducedMotion }: ForecastPopupProps) {
  const [spinCount, setSpinCount] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [revealedColors, setRevealedColors] = useState<string[]>([]);
  const [wheelRotation, setWheelRotation] = useState(0);
  const [showResult, setShowResult] = useState(false);
  
  // Parse lucky colors from forecast prediction (e.g., "Blue, Black" or "Light Green, Pastels")
  const luckyColors = forecast.prediction.split(",").map(c => c.trim());
  
  // Build wheel with 6 segments, ensuring lucky colors are included
  const buildWheelColors = () => {
    const allColors = Object.keys(allColorStyles);
    const wheel: { color: string; label: string }[] = [];
    
    // Add lucky colors first
    luckyColors.forEach(color => {
      if (allColorStyles[color]) {
        wheel.push({ color: allColorStyles[color].hex, label: color });
      }
    });
    
    // Fill remaining slots with other colors (up to 6 total)
    const remaining = allColors.filter(c => !luckyColors.includes(c));
    let idx = 0;
    while (wheel.length < 6 && idx < remaining.length) {
      wheel.push({ color: allColorStyles[remaining[idx]].hex, label: remaining[idx] });
      idx++;
    }
    
    return wheel;
  };
  
  const wheelColors = buildWheelColors();
  
  // Calculate the rotation needed to land on a specific color
  // The pointer is at the TOP. Segment 0 is at top when rotation=0.
  // To land on segment i, we rotate so that segment i moves to the top.
  // Since wheel rotates clockwise for positive values:
  // - Rotation 0 = segment 0 at top
  // - Rotation 60 = segment 5 at top (wheel moved clockwise, segment 5 now under pointer)
  // Formula: to land on segment i, rotate by (6 - i) * 60 degrees (mod 360)
  const getColorAngle = (colorLabel: string) => {
    const index = wheelColors.findIndex(w => w.label === colorLabel);
    if (index === -1) return 0; // fallback to segment 0
    // Rotate so segment i ends up at the top (under the pointer)
    // Add small offset to center the pointer in the segment
    return ((6 - index) % 6) * 60;
  };
  
  const colorStyles: Record<string, string> = Object.fromEntries(
    Object.entries(allColorStyles).map(([k, v]) => [k, v.gradient])
  );

  const maxSpins = luckyColors.length;
  
  const spinWheel = useCallback(() => {
    if (isSpinning || spinCount >= maxSpins) return;
    
    const currentSpin = spinCount;
    // Cycle through lucky colors, then repeat
    const colorIndex = currentSpin % luckyColors.length;
    const targetColor = luckyColors[colorIndex];
    const targetAngle = getColorAngle(targetColor);
    
    if (prefersReducedMotion) {
      if (currentSpin < luckyColors.length) {
        setRevealedColors(prev => [...prev, targetColor]);
      }
      setWheelRotation(prev => prev + targetAngle);
      const nextSpin = currentSpin + 1;
      setSpinCount(nextSpin);
      if (nextSpin >= luckyColors.length) {
        setShowResult(true);
      }
      return;
    }
    
    setIsSpinning(true);
    const fullSpins = 3 + currentSpin;
    // Calculate rotation to land on target segment
    // First normalize current rotation, then add full spins + target angle
    const baseRotation = Math.ceil(wheelRotation / 360) * 360;
    const newRotation = baseRotation + (fullSpins * 360) + targetAngle;
    
    setWheelRotation(newRotation);
    
    setTimeout(() => {
      if (currentSpin < luckyColors.length) {
        setRevealedColors(prev => [...prev, targetColor]);
      }
      setIsSpinning(false);
      const nextSpin = currentSpin + 1;
      setSpinCount(nextSpin);
      
      if (nextSpin >= luckyColors.length) {
        setTimeout(() => setShowResult(true), 200);
      }
    }, 1800);
  }, [isSpinning, spinCount, wheelRotation, prefersReducedMotion, luckyColors, getColorAngle, maxSpins]);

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

            {!showResult && spinCount < maxSpins && (
              <motion.div className="text-center">
                <Button
                  data-testid="button-spin-wheel"
                  onClick={spinWheel}
                  disabled={isSpinning}
                  className="bg-white text-purple-700 font-bold px-8 py-3 rounded-full shadow-lg"
                >
                  {isSpinning ? "Spinning..." : `Spin ${spinCount + 1} of ${maxSpins}`}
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
                <p className="text-yellow-300 text-xl font-bold">
                  {luckyColors.length === 1 
                    ? luckyColors[0] 
                    : luckyColors.slice(0, -1).join(", ") + " & " + luckyColors[luckyColors.length - 1]}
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
              2026 Year of the Horse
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
