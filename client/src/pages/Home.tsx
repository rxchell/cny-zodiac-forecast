import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { RotateCcw, Star } from "lucide-react";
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
            <h1 data-testid="text-header-title" className="text-sm md:text-lg font-bold text-yellow-400 font-serif">
              2026 Zodiac Forecast for Rat
            </h1>
          </div>
          
          <div className="flex items-center gap-2">
            <ShareButton fortune={currentFortune} />
            <MusicToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 pt-0 pb-24 space-y-4">
        <section data-testid="section-forecasts" className="-mt-2">
          <FloatingIcons forecasts={zodiacForecasts} />
        </section>

        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <DailyFortune />
          <VoteSection />
        </motion.section>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center py-6 px-4 rounded-xl mt-4 border-2 border-red-600 shadow-xl"
          style={{ background: 'linear-gradient(135deg, #fecaca 0%, #fef3c7 100%)' }}
        >
          <div className="flex justify-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-yellow-600 fill-yellow-500" />
            ))}
          </div>
          <p data-testid="text-footer-message" className="text-red-800 dark:text-red-100 text-lg font-bold">
            Wishing you prosperity and good fortune in 2026!
          </p>
          <p data-testid="text-footer-credit" className="text-red-700 dark:text-red-200 text-sm mt-2">
            Made with love for CNY 2026
          </p>
        </motion.footer>
      </main>
    </div>
  );
}
