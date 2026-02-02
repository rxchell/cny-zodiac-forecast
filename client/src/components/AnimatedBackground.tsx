import { motion } from "framer-motion";
import { useMemo } from "react";

interface AnimatedBackgroundProps {
  selectedAnimal: string;
}

function LanternAlley() {
  const lanterns = useMemo(() => 
    Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: 10 + (i * 12),
      delay: i * 0.5,
      size: 30 + Math.random() * 20,
    })), []);

  return (
    <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-red-950 to-slate-900">
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-slate-800 to-transparent" />
      {lanterns.map((l) => (
        <motion.div
          key={l.id}
          className="absolute"
          style={{ left: `${l.x}%`, top: "15%" }}
          animate={{ rotate: [-3, 3, -3] }}
          transition={{ duration: 4, delay: l.delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <div 
            className="bg-gradient-to-b from-red-500 to-red-700 rounded-full shadow-lg shadow-red-500/50"
            style={{ width: l.size, height: l.size * 1.3 }}
          />
          <div className="w-1 h-4 bg-yellow-600 mx-auto" />
        </motion.div>
      ))}
      <motion.div
        className="absolute bottom-20 text-4xl"
        animate={{ x: ["-10%", "110%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        🐀
      </motion.div>
    </div>
  );
}

function SpringFields() {
  const waves = useMemo(() => Array.from({ length: 5 }, (_, i) => ({ id: i, y: 50 + i * 10 })), []);

  return (
    <div className="absolute inset-0 bg-gradient-to-b from-amber-200 via-yellow-300 to-amber-400">
      <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/40 to-transparent" />
      {waves.map((w) => (
        <motion.div
          key={w.id}
          className="absolute left-0 right-0 h-8 bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-500"
          style={{ top: `${w.y}%`, opacity: 0.6 }}
          animate={{ x: [-20, 20, -20] }}
          transition={{ duration: 6 + w.id, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <div className="absolute bottom-20 left-1/4 text-6xl opacity-70">🐂</div>
    </div>
  );
}

function FirecrackerNight() {
  const sparks = useMemo(() => 
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 60,
      delay: Math.random() * 3,
    })), []);

  return (
    <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-red-950 to-slate-900">
      {sparks.map((s) => (
        <motion.div
          key={s.id}
          className="absolute w-2 h-2 bg-yellow-400 rounded-full"
          style={{ left: `${s.x}%`, top: `${s.y}%` }}
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 0.5] }}
          transition={{ duration: 1.5, delay: s.delay, repeat: Infinity }}
        />
      ))}
      <div className="absolute bottom-10 right-1/4 text-7xl opacity-60">🐅</div>
      <motion.div 
        className="absolute inset-0 bg-red-500/10"
        animate={{ opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </div>
  );
}

function MoonGarden() {
  const petals = useMemo(() => 
    Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 4,
    })), []);

  return (
    <div className="absolute inset-0 bg-gradient-to-b from-indigo-900 via-purple-900 to-indigo-950">
      <motion.div 
        className="absolute top-10 right-10 w-24 h-24 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-full shadow-lg shadow-yellow-200/50"
        animate={{ scale: [1, 1.05, 1], opacity: [0.9, 1, 0.9] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      {petals.map((p) => (
        <motion.div
          key={p.id}
          className="absolute text-2xl"
          style={{ left: `${p.x}%` }}
          initial={{ top: "-10%", opacity: 0 }}
          animate={{ top: "110%", opacity: [0, 1, 0] }}
          transition={{ duration: 8, delay: p.delay, repeat: Infinity, ease: "linear" }}
        >
          🌸
        </motion.div>
      ))}
      <div className="absolute bottom-16 left-1/3 text-5xl">🐇</div>
    </div>
  );
}

function HeavenlyAscent() {
  const clouds = useMemo(() => 
    Array.from({ length: 6 }, (_, i) => ({
      id: i,
      x: Math.random() * 80,
      y: 20 + Math.random() * 50,
      delay: Math.random() * 3,
    })), []);

  return (
    <div className="absolute inset-0 bg-gradient-to-b from-red-700 via-orange-600 to-yellow-500">
      {clouds.map((c) => (
        <motion.div
          key={c.id}
          className="absolute text-4xl opacity-60"
          style={{ left: `${c.x}%`, top: `${c.y}%` }}
          animate={{ y: [-10, 10, -10], x: [0, 20, 0] }}
          transition={{ duration: 6 + c.id, delay: c.delay, repeat: Infinity }}
        >
          ☁️
        </motion.div>
      ))}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 text-8xl"
        style={{ top: "30%" }}
        animate={{ y: [-5, 5, -5], scale: [1, 1.02, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        🐉
      </motion.div>
    </div>
  );
}

function JadeTemple() {
  const talismans = useMemo(() => 
    Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: 10 + Math.random() * 80,
      y: 10 + Math.random() * 70,
      delay: Math.random() * 2,
    })), []);

  return (
    <div className="absolute inset-0 bg-gradient-to-b from-emerald-900 via-teal-800 to-emerald-950">
      {talismans.map((t) => (
        <motion.div
          key={t.id}
          className="absolute w-3 h-6 bg-gradient-to-b from-yellow-400 to-amber-600 rounded-sm"
          style={{ left: `${t.x}%`, top: `${t.y}%` }}
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 3, delay: t.delay, repeat: Infinity }}
        />
      ))}
      <motion.div
        className="absolute bottom-20 left-1/2 -translate-x-1/2 text-6xl"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        🐍
      </motion.div>
    </div>
  );
}

function RedBannerWind() {
  const banners = useMemo(() => 
    Array.from({ length: 5 }, (_, i) => ({
      id: i,
      x: i * 20 + 10,
      delay: i * 0.3,
    })), []);

  return (
    <div className="absolute inset-0 bg-gradient-to-b from-orange-400 via-amber-500 to-orange-600">
      {banners.map((b) => (
        <motion.div
          key={b.id}
          className="absolute w-8 bg-gradient-to-b from-red-600 to-red-800 rounded-b-lg"
          style={{ left: `${b.x}%`, top: 0, height: "40%" }}
          animate={{ skewX: [-5, 5, -5] }}
          transition={{ duration: 3, delay: b.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <motion.div
        className="absolute bottom-10 text-6xl"
        animate={{ x: ["10%", "80%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      >
        🐎
      </motion.div>
    </div>
  );
}

function MountainBlessings() {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-slate-300 via-stone-400 to-amber-700">
      <svg className="absolute inset-0 w-full h-full opacity-40" viewBox="0 0 100 100" preserveAspectRatio="none">
        <polygon points="0,100 20,40 40,70 60,30 80,60 100,20 100,100" fill="rgba(0,0,0,0.3)" />
        <polygon points="0,100 30,50 50,80 70,45 100,60 100,100" fill="rgba(0,0,0,0.2)" />
      </svg>
      <motion.div 
        className="absolute top-20 left-10 text-5xl opacity-50"
        animate={{ x: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      >
        ☁️
      </motion.div>
      <div className="absolute bottom-16 right-1/4 text-6xl">🐐</div>
    </div>
  );
}

function FestivalRooftops() {
  const lights = useMemo(() => 
    Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: 5 + i * 8,
      delay: Math.random() * 2,
    })), []);

  return (
    <div className="absolute inset-0 bg-gradient-to-b from-indigo-900 via-purple-800 to-slate-900">
      <div className="absolute bottom-0 left-0 right-0 h-1/3">
        <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
          <path d="M0,30 L10,10 L20,20 L30,5 L40,15 L50,8 L60,18 L70,10 L80,20 L90,12 L100,25 L100,30 Z" fill="rgba(30,30,30,0.8)" />
        </svg>
      </div>
      {lights.map((l) => (
        <motion.div
          key={l.id}
          className="absolute w-2 h-2 bg-yellow-400 rounded-full"
          style={{ left: `${l.x}%`, top: "50%" }}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, delay: l.delay, repeat: Infinity }}
        />
      ))}
      <motion.div
        className="absolute text-5xl"
        style={{ top: "40%" }}
        animate={{ x: ["20%", "70%", "20%"] }}
        transition={{ duration: 8, repeat: Infinity }}
      >
        🐒
      </motion.div>
    </div>
  );
}

function GoldenDawn() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute inset-0"
        animate={{ 
          background: [
            "linear-gradient(to bottom, #fcd34d, #f59e0b, #dc2626)",
            "linear-gradient(to bottom, #fef3c7, #fcd34d, #f59e0b)",
            "linear-gradient(to bottom, #fcd34d, #f59e0b, #dc2626)",
          ]
        }}
        transition={{ duration: 8, repeat: Infinity }}
        style={{ background: "linear-gradient(to bottom, #fcd34d, #f59e0b, #dc2626)" }}
      />
      <motion.div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-32 h-32 bg-yellow-200 rounded-full blur-xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-amber-900/60 to-transparent" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-6xl">🐓</div>
    </div>
  );
}

function CourtyardWatch() {
  const tassels = useMemo(() => 
    Array.from({ length: 6 }, (_, i) => ({
      id: i,
      x: 15 + i * 14,
      delay: i * 0.4,
    })), []);

  return (
    <div className="absolute inset-0 bg-gradient-to-b from-amber-100 via-stone-200 to-amber-200">
      <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-red-800 to-red-900" />
      {tassels.map((t) => (
        <motion.div
          key={t.id}
          className="absolute w-2 h-12 bg-gradient-to-b from-red-600 to-red-800 rounded-b-full"
          style={{ left: `${t.x}%`, top: "80px" }}
          animate={{ rotate: [-8, 8, -8] }}
          transition={{ duration: 3, delay: t.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <motion.div
        className="absolute bottom-16 left-1/3 text-6xl"
        animate={{ rotate: [0, 5, 0, -5, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        🐕
      </motion.div>
    </div>
  );
}

function FortuneCourt() {
  const coins = useMemo(() => 
    Array.from({ length: 10 }, (_, i) => ({
      id: i,
      x: Math.random() * 80 + 10,
      delay: Math.random() * 3,
    })), []);

  return (
    <div className="absolute inset-0 bg-gradient-to-b from-pink-200 via-rose-100 to-amber-200">
      {coins.map((c) => (
        <motion.div
          key={c.id}
          className="absolute text-2xl"
          style={{ left: `${c.x}%` }}
          initial={{ bottom: "10%", opacity: 0 }}
          animate={{ bottom: "90%", opacity: [0, 1, 0] }}
          transition={{ duration: 6, delay: c.delay, repeat: Infinity, ease: "easeOut" }}
        >
          🪙
        </motion.div>
      ))}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-6xl"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        🐷
      </motion.div>
    </div>
  );
}

const backgrounds: Record<string, () => JSX.Element> = {
  rat: LanternAlley,
  ox: SpringFields,
  tiger: FirecrackerNight,
  rabbit: MoonGarden,
  dragon: HeavenlyAscent,
  snake: JadeTemple,
  horse: RedBannerWind,
  goat: MountainBlessings,
  monkey: FestivalRooftops,
  rooster: GoldenDawn,
  dog: CourtyardWatch,
  pig: FortuneCourt,
};

export default function AnimatedBackground({ selectedAnimal }: AnimatedBackgroundProps) {
  const BackgroundComponent = backgrounds[selectedAnimal] || LanternAlley;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <BackgroundComponent />
    </div>
  );
}
