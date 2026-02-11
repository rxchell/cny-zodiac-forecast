import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ThumbsUp, ThumbsDown, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useQuery, useMutation } from "@tanstack/react-query";
import horseImg from "@assets/horse_cny_1770793678138.png";
import loseSoundSrc from "@assets/freesound_community-080047_lose_funny_retro_video-game-80925_1770793766717.mp3";

function playVictoryFanfare() {
  try {
    const ctx = new AudioContext();
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const durations = [0.15, 0.15, 0.15, 0.3, 0.15, 0.4];

    let startTime = ctx.currentTime;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = "square";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + durations[i]);

      osc.start(startTime);
      osc.stop(startTime + durations[i]);
      startTime += durations[i];
    });

    const totalDuration = durations.reduce((a, b) => a + b, 0);
    setTimeout(() => ctx.close().catch(() => {}), (totalDuration + 1) * 1000);
  } catch (e) {}
}

export default function VoteSection() {
  const [noClickCount, setNoClickCount] = useState(0);
  const [hasVoted, setHasVoted] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const { data: voteData } = useQuery<{ yesVotes: number; noVotes: number }>({
    queryKey: ["/api/votes"],
  });

  const voteMutation = useMutation({
    mutationFn: async (vote: "yes" | "no") => {
      return apiRequest("POST", "/api/votes", { vote });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/votes"] });
    },
  });

  useEffect(() => {
    const img = new Image();
    img.src = horseImg;

    audioRef.current = new Audio(loseSoundSrc);
    audioRef.current.volume = 0.5;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handleYesClick = () => {
    setHasVoted(true);
    setShowConfetti(true);
    playVictoryFanfare();
    voteMutation.mutate("yes");
    setTimeout(() => setShowConfetti(false), 4000);
  };

  const handleNoClick = () => {
    setNoClickCount((prev) => prev + 1);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
      setTimeout(() => {
        audioRef.current?.pause();
      }, 1500);
    }
  };

  const yesButtonScale = 1 + noClickCount * 0.15;
  const noButtonScale = Math.max(0.5, 1 - noClickCount * 0.1);

  return (
    <Card className="p-4 border-2 border-yellow-400 shadow-2xl bg-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 data-testid="text-vote-title" className="text-xl font-bold text-red-800 dark:text-red-200 mb-4">
          Vote for Us!
        </h2>

        {!hasVoted ? (
          <div className="flex items-center justify-center gap-4">
            <motion.div
              animate={{ scale: yesButtonScale }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Button
                data-testid="button-vote-yes"
                onClick={handleYesClick}
                size="lg"
                className="bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-md border-2 border-green-400"
              >
                <ThumbsUp className="w-5 h-5 mr-2" />
                Yes!
              </Button>
            </motion.div>

            <motion.div
              animate={{
                scale: noButtonScale,
                rotate: noClickCount > 0 ? [0, -5, 5, -5, 5, 0] : 0,
              }}
              transition={{ duration: 0.5 }}
            >
              <Button
                data-testid="button-vote-no"
                onClick={handleNoClick}
                variant="outline"
                className="border-2 border-red-400 text-red-600 bg-white dark:bg-red-950 dark:text-red-300 shadow-md"
              >
                <ThumbsDown className="w-4 h-4 mr-2" />
                No
              </Button>
            </motion.div>
          </div>
        ) : (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-center relative overflow-visible"
          >
            <div className="relative mb-4 overflow-visible">
              <motion.div
                initial={{ x: "-120%", opacity: 0 }}
                animate={{ x: "0%", opacity: 1 }}
                transition={{ duration: 0.8, type: "spring", stiffness: 60, damping: 14 }}
                className="flex justify-center"
              >
                <motion.div
                  animate={{
                    y: [0, -12, 0, -8, 0],
                    rotate: [0, -3, 0, 2, 0],
                  }}
                  transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <motion.img
                    src={horseImg}
                    alt="Galloping CNY Horse"
                    className="w-32 h-32 object-contain drop-shadow-xl"
                    data-testid="img-galloping-horse"
                    animate={{
                      scaleX: [1, 1.03, 1, 0.97, 1],
                      scaleY: [1, 0.97, 1, 1.03, 1],
                    }}
                    transition={{
                      duration: 0.3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </motion.div>
              </motion.div>
            </div>

            <motion.div
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 10 }}
              className="mb-3"
            >
              <motion.h3
                data-testid="text-horseh-liao"
                className="text-3xl font-black tracking-wider"
                style={{
                  background: "linear-gradient(135deg, #f59e0b, #ef4444, #f59e0b)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  textShadow: "none",
                  filter: "drop-shadow(2px 2px 4px rgba(0,0,0,0.3))",
                }}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                HORSEH LIAO!
              </motion.h3>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex items-center justify-center gap-2 mb-2"
            >
              <Trophy className="w-6 h-6 text-yellow-500" />
              <p data-testid="text-vote-thanks" className="text-lg font-semibold text-red-700 dark:text-red-300">
                Thank you for voting!
              </p>
              <Trophy className="w-6 h-6 text-yellow-500" />
            </motion.div>

            <motion.p
              data-testid="text-vote-fortune-wish"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="text-muted-foreground text-sm"
            >
              May the Fire Horse gallop you to victory!
            </motion.p>

            <motion.div
              className="flex justify-center gap-1 mt-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ rotate: [0, 10, -10, 0], y: [0, -3, 0] }}
                  transition={{ duration: 1, delay: i * 0.1, repeat: Infinity }}
                >
                  <Trophy className="w-4 h-4 text-yellow-400" />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}

        {noClickCount > 0 && !hasVoted && (
          <motion.p
            data-testid="text-vote-message"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 text-sm text-muted-foreground italic"
          >
            {noClickCount === 1 && "Are you sure? The horses are sad..."}
            {noClickCount === 2 && "The Yes button looks friendlier now!"}
            {noClickCount === 3 && "Last chance! The horses are galloping away!"}
            {noClickCount >= 4 && "Fine, we'll accept your decision... eventually."}
          </motion.p>
        )}

      </motion.div>

      <AnimatePresence>
        {showConfetti && (
          <div className="fixed inset-0 pointer-events-none z-50">
            {[...Array(40)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute"
                initial={{
                  x: "50vw",
                  y: "50vh",
                  scale: 0,
                }}
                animate={{
                  x: `${Math.random() * 100}vw`,
                  y: `${Math.random() * 100}vh`,
                  scale: [0, 1, 1, 0],
                  rotate: [0, 360, 720],
                }}
                transition={{
                  duration: 2.5,
                  delay: Math.random() * 0.5,
                }}
              >
                <div
                  className="w-3 h-3 rounded-full"
                  style={{
                    backgroundColor: ["#ef4444", "#eab308", "#22c55e", "#f97316", "#a855f7", "#ec4899"][
                      Math.floor(Math.random() * 6)
                    ],
                  }}
                />
              </motion.div>
            ))}

            {[...Array(8)].map((_, i) => (
              <motion.div
                key={`star-${i}`}
                className="absolute text-yellow-400"
                initial={{
                  x: "50vw",
                  y: "50vh",
                  scale: 0,
                  opacity: 1,
                }}
                animate={{
                  x: `${10 + Math.random() * 80}vw`,
                  y: `${10 + Math.random() * 80}vh`,
                  scale: [0, 1.5, 0],
                  opacity: [1, 1, 0],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 2,
                  delay: 0.2 + Math.random() * 0.8,
                }}
              >
                <Trophy className="w-5 h-5" />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </Card>
  );
}
