import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, DollarSign, Sparkles } from "lucide-react";

interface IntroScreenProps {
  onComplete: () => void;
}

interface Coin {
  id: number;
  x: number;
  delay: number;
  size: number;
}

export default function IntroScreen({ onComplete }: IntroScreenProps) {
  const [tapCount, setTapCount] = useState(0);
  const [coins, setCoins] = useState<Coin[]>([]);
  const [showSecretMessage, setShowSecretMessage] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const spawnCoins = useCallback(() => {
    const newCoins: Coin[] = [];
    for (let i = 0; i < 20; i++) {
      newCoins.push({
        id: Date.now() + i,
        x: Math.random() * 100,
        delay: Math.random() * 0.5,
        size: 20 + Math.random() * 30,
      });
    }
    setCoins((prev) => [...prev, ...newCoins]);
    
    setTimeout(() => {
      setCoins((prev) => prev.filter((c) => !newCoins.find((nc) => nc.id === c.id)));
    }, 2000);
  }, []);

  const handleTap = useCallback(() => {
    const newCount = tapCount + 1;
    setTapCount(newCount);
    spawnCoins();

    if (newCount >= 5 && !showSecretMessage) {
      setShowSecretMessage(true);
      setTimeout(() => setShowSecretMessage(false), 3000);
    }

    if (newCount >= 3 && !isTransitioning) {
      setIsTransitioning(true);
      setTimeout(() => {
        onComplete();
      }, 1500);
    }
  }, [tapCount, spawnCoins, onComplete, showSecretMessage, isTransitioning]);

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
            className="absolute pointer-events-none z-10"
            style={{ left: `${coin.x}%` }}
            initial={{ y: -100, opacity: 1, rotate: 0 }}
            animate={{ y: "100vh", opacity: 0, rotate: 720 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, delay: coin.delay, ease: "easeIn" }}
          >
            <div
              className="rounded-full bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-600 border-2 border-yellow-200 flex items-center justify-center font-bold text-red-700 shadow-lg"
              style={{ width: coin.size, height: coin.size }}
            >
              <DollarSign className="w-1/2 h-1/2" />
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

      <div className="flex gap-4 md:gap-8 mb-8">
        <motion.button
          data-testid="button-rat-left"
          className="relative cursor-pointer select-none focus:outline-none"
          onClick={handleTap}
          whileTap={{ scale: 0.9 }}
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="w-28 h-28 md:w-36 md:h-36 bg-gradient-to-br from-gray-200 to-gray-400 rounded-full flex items-center justify-center shadow-xl border-4 border-yellow-400 pulse-glow">
            <div className="relative">
              <Sparkles className="w-12 h-12 md:w-16 md:h-16 text-gray-700" />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-pink-400 rounded-full" />
              <div className="absolute -top-1 -left-1 w-4 h-4 bg-pink-400 rounded-full" />
            </div>
          </div>
          <motion.div
            className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-red-700 font-bold text-sm shadow-md"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            TAP
          </motion.div>
        </motion.button>

        <motion.button
          data-testid="button-rat-right"
          className="relative cursor-pointer select-none focus:outline-none"
          onClick={handleTap}
          whileTap={{ scale: 0.9 }}
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
        >
          <div className="w-28 h-28 md:w-36 md:h-36 bg-gradient-to-br from-gray-300 to-gray-500 rounded-full flex items-center justify-center shadow-xl border-4 border-yellow-400 pulse-glow">
            <div className="relative">
              <Sparkles className="w-12 h-12 md:w-16 md:h-16 text-gray-600 transform -scale-x-100" />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-pink-400 rounded-full" />
              <div className="absolute -top-1 -left-1 w-4 h-4 bg-pink-400 rounded-full" />
            </div>
          </div>
          <motion.div
            className="absolute -top-2 -left-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-red-700 font-bold text-sm shadow-md"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
          >
            ME
          </motion.div>
        </motion.button>
      </div>

      <motion.p
        data-testid="text-intro-instruction"
        className="text-yellow-200 text-lg text-center px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Tap the lucky rats to reveal your fortune!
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
