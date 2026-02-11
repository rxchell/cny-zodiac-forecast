import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";

const MUSIC_URL = "https://archive.org/download/ChineseNewYearSong/CnySong1.mp3";

let sharedAudio: HTMLAudioElement | null = null;

export function getSharedAudio(): HTMLAudioElement {
  if (!sharedAudio) {
    sharedAudio = new Audio(MUSIC_URL);
    sharedAudio.loop = true;
    sharedAudio.volume = 0.02;
  }
  return sharedAudio;
}

interface MusicToggleProps {
  autoPlay?: boolean;
  volume?: number;
}

export default function MusicToggle({ autoPlay = false, volume = 0.04 }: MusicToggleProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasAutoPlayedRef = useRef(false);

  useEffect(() => {
    audioRef.current = getSharedAudio();
    audioRef.current.volume = volume;

    if (audioRef.current && !audioRef.current.paused) {
      setIsPlaying(true);
    }

    return () => {};
  }, [volume]);

  useEffect(() => {
    if (autoPlay && !hasAutoPlayedRef.current && audioRef.current) {
      hasAutoPlayedRef.current = true;
      audioRef.current.volume = volume;
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {});
    }
  }, [autoPlay, volume]);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {});
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5 }}
    >
      <Button
        data-testid="button-music-toggle"
        size="icon"
        variant="ghost"
        onClick={toggleMusic}
        className="bg-white/10 backdrop-blur-sm border border-white/20 text-white"
      >
        {isPlaying ? (
          <Volume2 className="w-5 h-5" />
        ) : (
          <VolumeX className="w-5 h-5" />
        )}
      </Button>
    </motion.div>
  );
}
