import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ThumbsUp, ThumbsDown, PartyPopper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useQuery, useMutation } from "@tanstack/react-query";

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
    audioRef.current = new Audio(
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    );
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
    voteMutation.mutate("yes");
    setTimeout(() => setShowConfetti(false), 3000);
  };

  const handleNoClick = () => {
    setNoClickCount((prev) => prev + 1);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
      setTimeout(() => {
        audioRef.current?.pause();
      }, 2000);
    }
  };

  const yesButtonScale = 1 + noClickCount * 0.15;
  const noButtonScale = Math.max(0.5, 1 - noClickCount * 0.1);

  return (
    <Card className="p-4 bg-gradient-to-br from-red-100 to-yellow-100 dark:from-red-900 dark:to-yellow-900 border-2 border-yellow-500/50 shadow-lg">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 data-testid="text-vote-title" className="text-xl font-bold text-red-800 dark:text-red-200 mb-2">
          Vote for Us!
        </h2>
        <p data-testid="text-vote-subtitle" className="text-red-700 dark:text-red-300 mb-4">
          Did you enjoy our CNY Zodiac experience?
        </p>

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
            className="text-center"
          >
            <PartyPopper className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
            <p data-testid="text-vote-thanks" className="text-xl font-semibold text-green-600 dark:text-green-400">
              Thank you for voting!
            </p>
            <p data-testid="text-vote-fortune-wish" className="text-muted-foreground mt-2">
              May fortune smile upon you!
            </p>
          </motion.div>
        )}

        {noClickCount > 0 && !hasVoted && (
          <motion.p
            data-testid="text-vote-message"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 text-sm text-muted-foreground italic"
          >
            {noClickCount === 1 && "Are you sure? The rats are sad..."}
            {noClickCount === 2 && "The Yes button looks friendlier now!"}
            {noClickCount === 3 && "Last chance! The rats are crying!"}
            {noClickCount >= 4 && "Fine, we'll accept your decision... eventually."}
          </motion.p>
        )}

        {voteData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 pt-4 border-t border-border"
          >
            <p data-testid="text-vote-count" className="text-sm text-muted-foreground">
              Total votes: {(voteData.yesVotes || 0) + (voteData.noVotes || 0)}
            </p>
          </motion.div>
        )}
      </motion.div>

      <AnimatePresence>
        {showConfetti && (
          <div className="fixed inset-0 pointer-events-none z-50">
            {[...Array(30)].map((_, i) => (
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
                  duration: 2,
                  delay: Math.random() * 0.5,
                }}
              >
                <div
                  className="w-3 h-3 rounded-full"
                  style={{
                    backgroundColor: ["#ef4444", "#eab308", "#22c55e", "#3b82f6", "#a855f7"][
                      Math.floor(Math.random() * 5)
                    ],
                  }}
                />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </Card>
  );
}
