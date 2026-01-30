import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Star, Sparkles } from "lucide-react";
import IntroScreen from "@/components/IntroScreen";
import ZodiacCard from "@/components/ZodiacCard";
import VoteSection from "@/components/VoteSection";
import DailyFortune from "@/components/DailyFortune";
import ShareButton from "@/components/ShareButton";
import MusicToggle from "@/components/MusicToggle";
import { zodiacForecasts } from "@shared/schema";

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);
  const [currentFortune, setCurrentFortune] = useState<string>("");

  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem("hasSeenIntro");
    if (hasSeenIntro) {
      setShowIntro(false);
    }
  }, []);

  const handleIntroComplete = () => {
    sessionStorage.setItem("hasSeenIntro", "true");
    setShowIntro(false);
  };

  if (showIntro) {
    return <IntroScreen onComplete={handleIntroComplete} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-700 via-red-600 to-red-800">
      <header className="sticky top-0 z-40 bg-gradient-to-r from-red-800 to-red-700 border-b border-yellow-400/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles className="w-6 h-6 text-yellow-400" />
            </motion.div>
            <h1 data-testid="text-header-title" className="text-lg md:text-xl font-bold text-yellow-400 font-serif">
              2026 Fortune
            </h1>
          </div>
          
          <div className="flex items-center gap-2">
            <ShareButton fortune={currentFortune} />
            <MusicToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 pb-24 space-y-6">
        <motion.section
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-4"
        >
          <motion.div
            className="inline-flex items-center gap-2 bg-yellow-400/20 backdrop-blur-sm rounded-full px-4 py-2 mb-4"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Star className="w-4 h-4 text-yellow-400" />
            <span data-testid="text-year-badge" className="text-yellow-400 text-sm font-medium">
              Year of the Rat 2026
            </span>
          </motion.div>
          
          <h2 data-testid="text-main-title" className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2 font-serif" style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.3)" }}>
            Your Zodiac Forecast
          </h2>
          <p data-testid="text-main-subtitle" className="text-yellow-200/80 max-w-md mx-auto">
            Tap each card to reveal your fortune for the Year of the Rat
          </p>
        </motion.section>

        <section className="space-y-4" data-testid="section-forecasts">
          {zodiacForecasts.map((forecast, index) => (
            <ZodiacCard key={forecast.id} forecast={forecast} index={index} />
          ))}
        </section>

        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <DailyFortune />
        </motion.section>

        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <VoteSection />
        </motion.section>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center py-6 border-t border-yellow-400/20"
        >
          <div className="flex justify-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              >
                <Star className="w-4 h-4 text-yellow-400" />
              </motion.div>
            ))}
          </div>
          <p data-testid="text-footer-message" className="text-yellow-200/60 text-sm">
            Wishing you prosperity and good fortune in 2026!
          </p>
          <p data-testid="text-footer-credit" className="text-yellow-200/40 text-xs mt-2">
            Made with love for CNY 2026
          </p>
        </motion.footer>
      </main>
    </div>
  );
}
