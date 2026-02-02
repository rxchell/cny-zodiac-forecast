import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";
import mouseImage from "@assets/mouse_1769993377292.jpg";

interface IntroScreenProps {
  onComplete: () => void;
}

interface Coin {
  id: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  delay: number;
  size: number;
  rotation: number;
}

export default function IntroScreen({ onComplete }: IntroScreenProps) {
  const [tapCount, setTapCount] = useState(0);
  const [coins, setCoins] = useState<Coin[]>([]);
  const [showSecretMessage, setShowSecretMessage] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [lastTappedSide, setLastTappedSide] = useState<'left' | 'right'>('left');
  const containerRef = useRef<HTMLDivElement>(null);

  const spawnCoinsFromRedPacket = useCallback((side: 'left' | 'right', tapNumber: number) => {
    const newCoins: Coin[] = [];
    // More coins with each tap: 12, 25, 40
    const coinCounts = [12, 25, 40];
    const count = coinCounts[Math.min(tapNumber - 1, 2)];
    
    // Red packet position (center of the mice image where they hold the red packets)
    // Left mouse holds packet at ~35% from left, right mouse at ~65%
    const startX = side === 'left' ? 35 : 65;
    const startY = 52; // Vertical center where red packets are
    
    for (let i = 0; i < count; i++) {
      // Coins spray outward in an arc from the red packet
      const angle = (Math.random() - 0.5) * Math.PI; // Random angle in semicircle
      const distance = 20 + Math.random() * 35; // How far coins travel
      const endX = startX + Math.cos(angle) * distance * (side === 'left' ? -1 : 1);
      const endY = startY + Math.sin(angle) * distance * 0.5 + Math.random() * 30;
      
      newCoins.push({
        id: Date.now() + i + Math.random() * 1000,
        startX,
        startY,
        endX: Math.max(5, Math.min(95, endX)),
        endY: Math.max(startY, Math.min(90, endY)),
        delay: Math.random() * 0.15,
        size: 20 + Math.random() * 28,
        rotation: Math.random() * 720 - 360,
      });
    }
    setCoins((prev) => [...prev, ...newCoins]);
  }, []);

  const handleTap = useCallback((side: 'left' | 'right') => {
    if (isTransitioning) return;
    
    const newCount = tapCount + 1;
    setTapCount(newCount);
    setLastTappedSide(side);
    spawnCoinsFromRedPacket(side, newCount);

    if (newCount >= 5 && !showSecretMessage) {
      setShowSecretMessage(true);
      setTimeout(() => setShowSecretMessage(false), 3000);
    }

    if (newCount >= 3) {
      setIsTransitioning(true);
      setTimeout(() => {
        onComplete();
      }, 1800);
    }
  }, [tapCount, spawnCoinsFromRedPacket, onComplete, showSecretMessage, isTransitioning]);

  return (
    <motion.div
      className="fixed inset-0 bg-gradient-to-b from-red-700 via-red-600 to-red-800 flex flex-col items-center justify-center overflow-hidden z-50"
      initial={{ opacity: 1 }}
      animate={{ opacity: isTransitioning ? 0 : 1 }}
      transition={{ duration: 1 }}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-yellow-400 opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            <Star className="w-4 h-4" />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {coins.map((coin) => (
          <motion.div
            key={coin.id}
            className="absolute pointer-events-none z-20"
            style={{ 
              left: `${coin.startX}%`, 
              top: `${coin.startY}%`,
              width: coin.size,
              height: coin.size,
            }}
            initial={{ 
              x: 0, 
              y: 0, 
              opacity: 1, 
              rotate: 0,
              scale: 0.3 
            }}
            animate={{ 
              x: `${(coin.endX - coin.startX) * 3}vw`,
              y: `${(coin.endY - coin.startY) * 2}vh`,
              opacity: [1, 1, 0.8],
              rotate: coin.rotation,
              scale: 1
            }}
            transition={{ 
              duration: 0.8 + Math.random() * 0.4, 
              delay: coin.delay, 
              ease: "easeOut" 
            }}
          >
            <div
              className="w-full h-full rounded-full bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-600 border-2 border-yellow-200 flex items-center justify-center font-bold text-red-700 shadow-lg"
            >
              <span className="text-xs font-bold">福</span>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      <motion.h1
        data-testid="text-intro-title"
        className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2 text-center px-4 font-serif"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.3)" }}
      >
        Year of the Horse 2026
      </motion.h1>
      
      <motion.p
        data-testid="text-intro-subtitle"
        className="text-2xl md:text-3xl text-yellow-200 mb-8 text-center font-bold uppercase tracking-wide"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        style={{ textShadow: "1px 1px 3px rgba(0,0,0,0.3)" }}
      >
        2026 FORECAST FOR RAT!!
      </motion.p>

      <motion.div 
        ref={containerRef}
        className="relative w-full max-w-md md:max-w-xl px-4 mb-6"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        {/* Mouse image with clickable areas over each mouse */}
        <div className="relative">
          <img 
            src={mouseImage} 
            alt="Two cute mice holding red packets" 
            className="w-full h-auto rounded-lg shadow-2xl"
            data-testid="img-intro-mice"
          />
          
          {/* Left mouse clickable area - over left mouse's red packet */}
          <motion.button
            data-testid="button-rat-left"
            className="absolute left-[8%] top-[20%] w-[40%] h-[70%] cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400 rounded-full"
            onClick={() => handleTap('left')}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: lastTappedSide === 'left' && tapCount > 0 
                ? ['0 0 0 0 rgba(250, 204, 21, 0)', '0 0 0 20px rgba(250, 204, 21, 0.4)', '0 0 0 0 rgba(250, 204, 21, 0)']
                : '0 0 0 0 rgba(250, 204, 21, 0)'
            }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="absolute -top-1 left-1/2 -translate-x-1/2 bg-yellow-400 text-red-700 px-3 py-1 rounded-full font-bold text-sm shadow-lg"
              animate={{ y: [0, -5, 0], scale: [1, 1.05, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              TAP!
            </motion.div>
          </motion.button>
          
          {/* Right mouse clickable area - over right mouse's red packet */}
          <motion.button
            data-testid="button-rat-right"
            className="absolute right-[8%] top-[20%] w-[40%] h-[70%] cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400 rounded-full"
            onClick={() => handleTap('right')}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: lastTappedSide === 'right' && tapCount > 0 
                ? ['0 0 0 0 rgba(250, 204, 21, 0)', '0 0 0 20px rgba(250, 204, 21, 0.4)', '0 0 0 0 rgba(250, 204, 21, 0)']
                : '0 0 0 0 rgba(250, 204, 21, 0)'
            }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="absolute -top-1 left-1/2 -translate-x-1/2 bg-yellow-400 text-red-700 px-3 py-1 rounded-full font-bold text-sm shadow-lg"
              animate={{ y: [0, -5, 0], scale: [1, 1.05, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
            >
              TAP!
            </motion.div>
          </motion.button>
        </div>
        
        {/* Glow effect under image */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-yellow-400/30 via-transparent to-transparent rounded-lg blur-xl" />
      </motion.div>

      <motion.p
        data-testid="text-intro-instruction"
        className="text-yellow-200 text-lg text-center px-4 font-semibold"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        {tapCount === 0 && "Tap the lucky rats 3 times!"}
        {tapCount === 1 && "Keep tapping! 2 more times!"}
        {tapCount === 2 && "One more tap for maximum luck!"}
        {tapCount >= 3 && "Fortune awaits..."}
      </motion.p>

      <AnimatePresence>
        {showSecretMessage && (
          <motion.div
            data-testid="text-secret-message"
            className="absolute top-1/4 bg-yellow-400 text-red-700 px-6 py-4 rounded-lg shadow-2xl text-center z-20"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
          >
            <p className="font-bold text-lg">Secret Blessing Unlocked!</p>
            <p className="text-sm mt-1">May your year be filled with endless prosperity!</p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="absolute bottom-8 left-0 right-0 flex justify-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className={`w-3 h-3 rounded-full ${tapCount >= i ? "bg-yellow-400" : "bg-red-900"}`}
            animate={tapCount >= i ? { scale: [1, 1.3, 1] } : {}}
            transition={{ duration: 0.3 }}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}
