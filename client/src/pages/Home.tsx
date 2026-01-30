import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Star, Sparkles, RotateCcw, Hand } from "lucide-react";
import IntroScreen from "@/components/IntroScreen";
import ZodiacCard from "@/components/ZodiacCard";
import VoteSection from "@/components/VoteSection";
import DailyFortune from "@/components/DailyFortune";
import ShareButton from "@/components/ShareButton";
import MusicToggle from "@/components/MusicToggle";
import { Button } from "@/components/ui/button";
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

  const handleBackToIntro = () => {
    sessionStorage.removeItem("hasSeenIntro");
    setShowIntro(true);
  };

  if (showIntro) {
    return <IntroScreen onComplete={handleIntroComplete} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-700 via-red-600 to-red-800 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-400 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-5 w-24 h-24 bg-pink-400 rounded-full blur-2xl" />
        <div className="absolute bottom-1/4 left-1/4 w-40 h-40 bg-yellow-300 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-1/3 w-28 h-28 bg-emerald-400 rounded-full blur-2xl" />
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={`cloud-${i}`}
            className="absolute"
            style={{
              left: `${(i * 18) % 100}%`,
              top: `${15 + (i * 15) % 50}%`,
            }}
          >
            <div className="w-16 h-8 bg-white/10 rounded-full blur-md" />
          </div>
        ))}
      </div>

      <header className="sticky top-0 z-40 bg-gradient-to-r from-red-800 to-red-700 border-b border-yellow-400/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <Button
              data-testid="button-back-to-intro"
              variant="ghost"
              size="icon"
              onClick={handleBackToIntro}
              className="text-yellow-400"
            >
              <RotateCcw className="w-5 h-5" />
            </Button>
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: 2 }}
            >
              <Sparkles className="w-6 h-6 text-yellow-400" />
            </motion.div>
            <h1 data-testid="text-header-title" className="text-lg md:text-xl font-bold text-yellow-400 font-serif">
              RAT 2026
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
          <div
            className="inline-flex items-center gap-2 bg-yellow-400/20 backdrop-blur-sm rounded-full px-4 py-2 mb-4"
          >
            <Star className="w-4 h-4 text-yellow-400" />
            <span data-testid="text-year-badge" className="text-yellow-400 text-sm font-medium">
              Year of the Horse 2026
            </span>
          </div>
          
          <h2 data-testid="text-main-title" className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2 font-serif uppercase" style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.3)" }}>
            2026 FORECAST FOR RAT!!
          </h2>
          <p data-testid="text-main-subtitle" className="text-yellow-200/80 max-w-md mx-auto">
            Tap each card to reveal your fortune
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
          className="text-center py-8 border-t border-yellow-400/20 relative"
        >
          <motion.div
            className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-gray-200 to-gray-400 rounded-full flex items-center justify-center border-4 border-yellow-400 shadow-xl"
            initial={{ rotate: 0 }}
            animate={{ rotate: [-5, 5, -5, 0] }}
            transition={{ duration: 1.5, repeat: 1 }}
          >
            <div className="relative">
              <Sparkles className="w-8 h-8 text-gray-600" />
              <motion.div
                className="absolute -right-4 -top-2"
                initial={{ rotate: 0 }}
                animate={{ rotate: [0, 20, 0] }}
                transition={{ duration: 0.4, repeat: 3 }}
              >
                <Hand className="w-5 h-5 text-gray-600" />
              </motion.div>
            </div>
          </motion.div>
          
          <div className="flex justify-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-yellow-400" />
            ))}
          </div>
          <p data-testid="text-footer-message" className="text-yellow-200/80 text-base font-medium">
            Wishing you prosperity and good fortune in 2026!
          </p>
          <p data-testid="text-footer-credit" className="text-yellow-200/50 text-sm mt-2">
            Made with love for CNY 2026
          </p>
        </motion.footer>
      </main>
    </div>
  );
}
