import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, RefreshCw, Gift, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import type { DailyFortune as DailyFortuneType } from "@shared/schema";

export default function DailyFortune() {
  const [isRevealed, setIsRevealed] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  const { data: fortune, isLoading } = useQuery<DailyFortuneType>({
    queryKey: ["/api/daily-fortune"],
    enabled: isRevealed,
  });

  const revealFortune = () => {
    setIsShaking(true);
    setTimeout(() => {
      setIsShaking(false);
      setIsRevealed(true);
    }, 500);
  };

  const resetFortune = () => {
    setIsRevealed(false);
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 border-2 border-purple-400/30 overflow-hidden relative">
      <div className="absolute top-2 right-2 opacity-20">
        <Sparkles className="w-20 h-20 text-purple-400" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10"
      >
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-purple-500" />
          <h2 data-testid="text-daily-fortune-title" className="text-xl font-bold text-foreground">Daily Rat Fortune</h2>
        </div>

        <p data-testid="text-daily-fortune-subtitle" className="text-sm text-muted-foreground mb-4">
          Special fortune for those born in the Year of the Rat
        </p>

        <AnimatePresence mode="wait">
          {!isRevealed ? (
            <motion.div
              key="hidden"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-6"
            >
              <motion.div
                animate={isShaking ? { rotate: [0, -10, 10, -10, 10, 0] } : {}}
                transition={{ duration: 0.5 }}
              >
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center shadow-lg">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
              </motion.div>
              
              <Button
                data-testid="button-reveal-fortune"
                onClick={revealFortune}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Reveal Today's Fortune
              </Button>
            </motion.div>
          ) : (
            <motion.div
              key="revealed"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-4"
            >
              {isLoading ? (
                <div className="text-center py-4">
                  <div className="animate-spin w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full mx-auto" />
                </div>
              ) : fortune ? (
                <>
                  <div className="bg-white/50 dark:bg-black/20 rounded-lg p-4 backdrop-blur-sm">
                    <p data-testid="text-fortune-message" className="text-lg font-medium text-foreground text-center italic">
                      "{fortune.message}"
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/30 dark:bg-black/10 rounded-lg p-3 text-center">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <Gift className="w-3 h-3 text-muted-foreground" />
                        <p data-testid="text-lucky-item-label" className="text-xs text-muted-foreground">Lucky Item</p>
                      </div>
                      <p data-testid="text-lucky-item" className="font-semibold text-purple-600 dark:text-purple-400">
                        {fortune.luckyItem}
                      </p>
                    </div>
                    <div className="bg-white/30 dark:bg-black/10 rounded-lg p-3 text-center">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <Clock className="w-3 h-3 text-muted-foreground" />
                        <p data-testid="text-lucky-time-label" className="text-xs text-muted-foreground">Lucky Time</p>
                      </div>
                      <p data-testid="text-lucky-time" className="font-semibold text-pink-600 dark:text-pink-400">
                        {fortune.luckyTime}
                      </p>
                    </div>
                  </div>
                </>
              ) : null}

              <div className="text-center pt-2">
                <Button
                  data-testid="button-reset-fortune"
                  variant="ghost"
                  size="sm"
                  onClick={resetFortune}
                  className="text-muted-foreground"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Read Again
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </Card>
  );
}
