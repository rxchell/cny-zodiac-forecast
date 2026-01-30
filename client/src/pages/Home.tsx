import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Star, Sparkles, RotateCcw, Hand } from "lucide-react";
import IntroScreen from "@/components/IntroScreen";
import FloatingIcons from "@/components/FloatingIcons";
import VoteSection from "@/components/VoteSection";
import DailyFortune from "@/components/DailyFortune";
import ShareButton from "@/components/ShareButton";
import MusicToggle from "@/components/MusicToggle";
import MouseCityBackground from "@/components/MouseCityBackground";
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
    <div className="min-h-screen relative overflow-hidden">
      {/* Immersive 3D Mouse City Background */}
      <MouseCityBackground />

      <header className="sticky top-0 z-40 bg-gradient-to-r from-red-700/90 to-red-600/90 border-b border-yellow-400/30 backdrop-blur-md">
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
            className="inline-flex items-center gap-2 bg-red-800/80 backdrop-blur-sm rounded-full px-4 py-2 mb-4 border border-yellow-400/30"
          >
            <Star className="w-4 h-4 text-yellow-400" />
            <span data-testid="text-year-badge" className="text-yellow-200 text-sm font-medium">
              Year of the Horse 2026
            </span>
          </div>
          
          <h2 data-testid="text-main-title" className="text-3xl md:text-4xl font-bold text-red-800 mb-2 font-serif uppercase" style={{ textShadow: "2px 2px 0px rgba(255,215,0,0.6), 0 0 20px rgba(255,215,0,0.3)" }}>
            2026 FORECAST FOR RAT!!
          </h2>
        </motion.section>

        <section data-testid="section-forecasts">
          <FloatingIcons forecasts={zodiacForecasts} />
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
          className="text-center py-8 border-t border-red-800/20 relative bg-gradient-to-t from-amber-700/30 to-transparent rounded-t-3xl mt-4"
        >
          <motion.div
            className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center border-4 border-yellow-400 shadow-xl"
            initial={{ rotate: 0 }}
            animate={{ rotate: [-5, 5, -5, 0] }}
            transition={{ duration: 1.5, repeat: 1 }}
          >
            <div className="relative">
              <Sparkles className="w-8 h-8 text-yellow-400" />
              <motion.div
                className="absolute -right-4 -top-2"
                initial={{ rotate: 0 }}
                animate={{ rotate: [0, 20, 0] }}
                transition={{ duration: 0.4, repeat: 3 }}
              >
                <Hand className="w-5 h-5 text-yellow-300" />
              </motion.div>
            </div>
          </motion.div>
          
          <div className="flex justify-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-yellow-500" />
            ))}
          </div>
          <p data-testid="text-footer-message" className="text-red-800 text-base font-medium" style={{ textShadow: "1px 1px 0 rgba(255,215,0,0.4)" }}>
            Wishing you prosperity and good fortune in 2026!
          </p>
          <p data-testid="text-footer-credit" className="text-red-700/70 text-sm mt-2">
            Made with love for CNY 2026
          </p>
        </motion.footer>
      </main>
    </div>
  );
}
