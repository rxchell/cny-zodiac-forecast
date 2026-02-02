import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { RotateCcw, Star } from "lucide-react";
import IntroScreen from "@/components/IntroScreen";
import FloatingIcons from "@/components/FloatingIcons";
import VoteSection from "@/components/VoteSection";
import ShareButton from "@/components/ShareButton";
import MusicToggle from "@/components/MusicToggle";
import MouseCityBackground from "@/components/MouseCityBackground";
import ZodiacSelector from "@/components/ZodiacSelector";
import { Button } from "@/components/ui/button";
import { getZodiacForecasts, zodiacAnimals } from "@shared/schema";

const animalBackgrounds: Record<string, string> = {
  rat: "from-yellow-200 via-yellow-100 to-yellow-200",
  ox: "from-yellow-200 via-yellow-100 to-yellow-200",
  tiger: "from-yellow-200 via-yellow-100 to-yellow-200",
  rabbit: "from-amber-700 via-yellow-700 to-amber-800",
  dragon: "from-yellow-200 via-yellow-100 to-yellow-200",
  snake: "from-yellow-200 via-yellow-100 to-yellow-200",
  horse: "from-yellow-200 via-yellow-100 to-yellow-200",
  goat: "from-amber-700 via-yellow-700 to-amber-800",
  monkey: "from-yellow-200 via-yellow-100 to-yellow-200",
  rooster: "from-amber-700 via-yellow-700 to-amber-800",
  dog: "from-yellow-200 via-yellow-100 to-yellow-200",
  pig: "from-yellow-200 via-yellow-100 to-yellow-200",
};

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);
  const [currentFortune, setCurrentFortune] = useState<string>("");
  const [selectedAnimal, setSelectedAnimal] = useState("rat"); // Default to Rat

  const forecasts = getZodiacForecasts(selectedAnimal);
  const currentAnimal = zodiacAnimals.find(a => a.id === selectedAnimal)!;
  const backgroundGradient = animalBackgrounds[selectedAnimal] || animalBackgrounds.rat;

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
    <div className={`min-h-screen relative overflow-hidden bg-gradient-to-b ${backgroundGradient} transition-all duration-500`}>
      {/* Immersive 3D Mouse City Background */}
      <MouseCityBackground />

      <header className="sticky top-0 z-40 bg-gradient-to-r from-red-700/90 to-red-600/90 border-b border-yellow-400/30 backdrop-blur-md">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Button
              data-testid="button-back-to-intro"
              variant="ghost"
              size="icon"
              onClick={handleBackToIntro}
              className="text-yellow-400"
            >
              <RotateCcw className="w-5 h-5" />
            </Button>
            <h1 className="text-yellow-400 font-bold text-lg whitespace-nowrap">2026 Zodiac Forecast</h1>
          </div>
          
          <div className="flex items-center gap-2">
            <ShareButton fortune={currentFortune} />
            <MusicToggle />
          </div>
        </div>
      </header>

      <ZodiacSelector 
        selectedAnimal={selectedAnimal} 
        onSelectAnimal={setSelectedAnimal} 
      />

      <main className="container mx-auto px-4 pt-0 pb-24 space-y-4 relative z-10">
        <section data-testid="section-forecasts" className="-mt-2">
          <FloatingIcons forecasts={forecasts} selectedAnimal={selectedAnimal} />
        </section>

        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <VoteSection />
        </motion.section>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center py-6 px-4 rounded-xl mt-4 border-4 border-yellow-400 shadow-2xl bg-red-700"
        >
          <div className="flex justify-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-yellow-300 fill-yellow-400" />
            ))}
          </div>
          <p data-testid="text-footer-message" className="text-white text-lg font-bold">
            Wishing {currentAnimal.name} prosperity in 2026!
          </p>
          <p data-testid="text-footer-credit" className="text-yellow-200 text-sm mt-2">
            Made with love for CNY 2026
          </p>
        </motion.footer>
      </main>
    </div>
  );
}
