import { motion } from "framer-motion";

interface ZodiacAnimalCarrierProps {
  children: React.ReactNode;
  animalId: string;
  variant?: number;
  prefersReducedMotion?: boolean;
}

export default function ZodiacAnimalCarrier({ 
  children, 
  animalId,
  variant = 0,
  prefersReducedMotion = false 
}: ZodiacAnimalCarrierProps) {
  const outfitColors = [
    { primary: "#dc2626", secondary: "#fbbf24", accent: "#b91c1c" },
    { primary: "#c2410c", secondary: "#facc15", accent: "#9a3412" },
    { primary: "#be123c", secondary: "#fcd34d", accent: "#9f1239" },
    { primary: "#dc2626", secondary: "#f59e0b", accent: "#b91c1c" },
    { primary: "#ea580c", secondary: "#fbbf24", accent: "#c2410c" },
    { primary: "#e11d48", secondary: "#fcd34d", accent: "#be123c" },
  ];
  
  const colors = outfitColors[variant % outfitColors.length];
  const hasHat = variant % 2 === 0;

  const renderAnimal = () => {
    switch (animalId) {
      case "rat":
        return <RatSVG colors={colors} hasHat={hasHat} />;
      case "ox":
        return <OxSVG colors={colors} hasHat={hasHat} />;
      case "tiger":
        return <TigerSVG colors={colors} hasHat={hasHat} />;
      case "rabbit":
        return <RabbitSVG colors={colors} hasHat={hasHat} />;
      case "dragon":
        return <DragonSVG colors={colors} hasHat={hasHat} />;
      case "snake":
        return <SnakeSVG colors={colors} hasHat={hasHat} />;
      case "horse":
        return <HorseSVG colors={colors} hasHat={hasHat} />;
      case "goat":
        return <GoatSVG colors={colors} hasHat={hasHat} />;
      case "monkey":
        return <MonkeySVG colors={colors} hasHat={hasHat} />;
      case "rooster":
        return <RoosterSVG colors={colors} hasHat={hasHat} />;
      case "dog":
        return <DogSVG colors={colors} hasHat={hasHat} />;
      case "pig":
        return <PigSVG colors={colors} hasHat={hasHat} />;
      default:
        return <RatSVG colors={colors} hasHat={hasHat} />;
    }
  };

  return (
    <div className="relative flex flex-col items-center">
      <motion.div 
        className="relative z-10 mb-0"
        animate={prefersReducedMotion ? {} : { y: [0, -3, 0] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
      {renderAnimal()}
    </div>
  );
}

interface AnimalSVGProps {
  colors: { primary: string; secondary: string; accent: string };
  hasHat: boolean;
}

function RatSVG({ colors, hasHat }: AnimalSVGProps) {
  return (
    <svg viewBox="0 0 60 70" className="w-14 h-16 md:w-16 md:h-18">
      <ellipse cx="12" cy="18" rx="10" ry="10" fill="#9ca3af" stroke="#6b7280" strokeWidth="1"/>
      <ellipse cx="48" cy="18" rx="10" ry="10" fill="#9ca3af" stroke="#6b7280" strokeWidth="1"/>
      <ellipse cx="12" cy="18" rx="6" ry="6" fill="#fda4af"/>
      <ellipse cx="48" cy="18" rx="6" ry="6" fill="#fda4af"/>
      <ellipse cx="30" cy="28" rx="18" ry="16" fill="#9ca3af" stroke="#6b7280" strokeWidth="1"/>
      <ellipse cx="30" cy="32" rx="12" ry="10" fill="#e5e7eb"/>
      <circle cx="23" cy="26" r="4" fill="#1f2937"/>
      <circle cx="37" cy="26" r="4" fill="#1f2937"/>
      <circle cx="24" cy="25" r="1.5" fill="white"/>
      <circle cx="38" cy="25" r="1.5" fill="white"/>
      <ellipse cx="17" cy="32" rx="3" ry="2" fill="#fda4af" opacity="0.6"/>
      <ellipse cx="43" cy="32" rx="3" ry="2" fill="#fda4af" opacity="0.6"/>
      <ellipse cx="30" cy="34" rx="3" ry="2.5" fill="#fb7185"/>
      <path d="M26 38 Q30 42 34 38" stroke="#6b7280" strokeWidth="1" fill="none"/>
      <line x1="10" y1="34" x2="0" y2="32" stroke="#6b7280" strokeWidth="0.5"/>
      <line x1="10" y1="36" x2="0" y2="38" stroke="#6b7280" strokeWidth="0.5"/>
      <line x1="50" y1="34" x2="60" y2="32" stroke="#6b7280" strokeWidth="0.5"/>
      <line x1="50" y1="36" x2="60" y2="38" stroke="#6b7280" strokeWidth="0.5"/>
      <ellipse cx="30" cy="58" rx="16" ry="10" fill={colors.primary} stroke={colors.accent} strokeWidth="1"/>
      <ellipse cx="30" cy="56" rx="14" ry="5" fill={colors.secondary}/>
      <circle cx="26" cy="54" r="1.5" fill={colors.accent}/>
      <circle cx="34" cy="54" r="1.5" fill={colors.accent}/>
      {hasHat ? (
        <>
          <ellipse cx="30" cy="8" rx="14" ry="6" fill={colors.primary}/>
          <path d="M16 8 L30 -4 L44 8" fill={colors.primary} stroke={colors.accent} strokeWidth="0.5"/>
          <circle cx="30" cy="-4" r="3" fill={colors.secondary}/>
        </>
      ) : (
        <circle cx="30" cy="12" r="4" fill={colors.secondary} stroke={colors.accent} strokeWidth="0.5"/>
      )}
    </svg>
  );
}

function OxSVG({ colors, hasHat }: AnimalSVGProps) {
  return (
    <svg viewBox="0 0 60 70" className="w-14 h-16 md:w-16 md:h-18">
      <ellipse cx="8" cy="22" rx="8" ry="6" fill="#78716c" stroke="#57534e" strokeWidth="1"/>
      <ellipse cx="52" cy="22" rx="8" ry="6" fill="#78716c" stroke="#57534e" strokeWidth="1"/>
      <path d="M4 16 L0 8" stroke="#a8a29e" strokeWidth="3" strokeLinecap="round"/>
      <path d="M56 16 L60 8" stroke="#a8a29e" strokeWidth="3" strokeLinecap="round"/>
      <ellipse cx="30" cy="30" rx="20" ry="18" fill="#78716c" stroke="#57534e" strokeWidth="1"/>
      <ellipse cx="30" cy="36" rx="10" ry="8" fill="#d6d3d1"/>
      <circle cx="22" cy="26" r="4" fill="#1f2937"/>
      <circle cx="38" cy="26" r="4" fill="#1f2937"/>
      <circle cx="23" cy="25" r="1.5" fill="white"/>
      <circle cx="39" cy="25" r="1.5" fill="white"/>
      <ellipse cx="30" cy="38" rx="5" ry="3" fill="#a8a29e"/>
      <ellipse cx="28" cy="37" rx="1" ry="1.5" fill="#57534e"/>
      <ellipse cx="32" cy="37" rx="1" ry="1.5" fill="#57534e"/>
      <ellipse cx="30" cy="58" rx="16" ry="10" fill={colors.primary} stroke={colors.accent} strokeWidth="1"/>
      <ellipse cx="30" cy="56" rx="14" ry="5" fill={colors.secondary}/>
      {hasHat && (
        <>
          <ellipse cx="30" cy="10" rx="12" ry="5" fill={colors.primary}/>
          <path d="M18 10 L30 -2 L42 10" fill={colors.primary}/>
          <circle cx="30" cy="-2" r="3" fill={colors.secondary}/>
        </>
      )}
    </svg>
  );
}

function TigerSVG({ colors, hasHat }: AnimalSVGProps) {
  return (
    <svg viewBox="0 0 60 70" className="w-14 h-16 md:w-16 md:h-18">
      <ellipse cx="10" cy="16" rx="9" ry="8" fill="#f97316" stroke="#ea580c" strokeWidth="1"/>
      <ellipse cx="50" cy="16" rx="9" ry="8" fill="#f97316" stroke="#ea580c" strokeWidth="1"/>
      <ellipse cx="10" cy="16" rx="5" ry="4" fill="#fef3c7"/>
      <ellipse cx="50" cy="16" rx="5" ry="4" fill="#fef3c7"/>
      <ellipse cx="30" cy="28" rx="20" ry="18" fill="#f97316" stroke="#ea580c" strokeWidth="1"/>
      <path d="M18 18 L22 28" stroke="#1f2937" strokeWidth="2"/>
      <path d="M42 18 L38 28" stroke="#1f2937" strokeWidth="2"/>
      <path d="M30 12 L30 22" stroke="#1f2937" strokeWidth="2"/>
      <ellipse cx="30" cy="34" rx="12" ry="10" fill="#fef3c7"/>
      <circle cx="22" cy="26" r="4" fill="#1f2937"/>
      <circle cx="38" cy="26" r="4" fill="#1f2937"/>
      <circle cx="23" cy="25" r="1.5" fill="white"/>
      <circle cx="39" cy="25" r="1.5" fill="white"/>
      <ellipse cx="30" cy="34" rx="3" ry="2.5" fill="#1f2937"/>
      <path d="M27 38 L30 42 L33 38" stroke="#1f2937" strokeWidth="1" fill="none"/>
      <ellipse cx="30" cy="58" rx="16" ry="10" fill={colors.primary} stroke={colors.accent} strokeWidth="1"/>
      <ellipse cx="30" cy="56" rx="14" ry="5" fill={colors.secondary}/>
      {hasHat && (
        <>
          <ellipse cx="30" cy="6" rx="12" ry="5" fill={colors.primary}/>
          <path d="M18 6 L30 -6 L42 6" fill={colors.primary}/>
          <circle cx="30" cy="-6" r="3" fill={colors.secondary}/>
        </>
      )}
    </svg>
  );
}

function RabbitSVG({ colors, hasHat }: AnimalSVGProps) {
  return (
    <svg viewBox="0 0 60 70" className="w-14 h-16 md:w-16 md:h-18">
      <ellipse cx="18" cy="8" rx="6" ry="16" fill="#e5e7eb" stroke="#d1d5db" strokeWidth="1"/>
      <ellipse cx="42" cy="8" rx="6" ry="16" fill="#e5e7eb" stroke="#d1d5db" strokeWidth="1"/>
      <ellipse cx="18" cy="8" rx="3" ry="12" fill="#fda4af"/>
      <ellipse cx="42" cy="8" rx="3" ry="12" fill="#fda4af"/>
      <ellipse cx="30" cy="32" rx="18" ry="16" fill="#e5e7eb" stroke="#d1d5db" strokeWidth="1"/>
      <circle cx="22" cy="28" r="4" fill="#1f2937"/>
      <circle cx="38" cy="28" r="4" fill="#1f2937"/>
      <circle cx="23" cy="27" r="1.5" fill="white"/>
      <circle cx="39" cy="27" r="1.5" fill="white"/>
      <ellipse cx="17" cy="34" rx="3" ry="2" fill="#fda4af" opacity="0.6"/>
      <ellipse cx="43" cy="34" rx="3" ry="2" fill="#fda4af" opacity="0.6"/>
      <ellipse cx="30" cy="36" rx="3" ry="2" fill="#fda4af"/>
      <path d="M27 40 Q30 42 33 40" stroke="#9ca3af" strokeWidth="1" fill="none"/>
      <ellipse cx="30" cy="58" rx="16" ry="10" fill={colors.primary} stroke={colors.accent} strokeWidth="1"/>
      <ellipse cx="30" cy="56" rx="14" ry="5" fill={colors.secondary}/>
      {hasHat && (
        <>
          <ellipse cx="30" cy="20" rx="10" ry="4" fill={colors.primary}/>
          <circle cx="30" cy="16" r="3" fill={colors.secondary}/>
        </>
      )}
    </svg>
  );
}

function DragonSVG({ colors, hasHat }: AnimalSVGProps) {
  return (
    <svg viewBox="0 0 60 70" className="w-14 h-16 md:w-16 md:h-18">
      <path d="M8 20 L4 8 L12 16" fill="#22c55e"/>
      <path d="M52 20 L56 8 L48 16" fill="#22c55e"/>
      <path d="M20 8 L30 0 L40 8" fill="#22c55e"/>
      <ellipse cx="30" cy="28" rx="20" ry="18" fill="#22c55e" stroke="#16a34a" strokeWidth="1"/>
      <ellipse cx="30" cy="34" rx="12" ry="10" fill="#86efac"/>
      <circle cx="20" cy="24" r="5" fill="#fef3c7"/>
      <circle cx="40" cy="24" r="5" fill="#fef3c7"/>
      <circle cx="20" cy="24" r="3" fill="#dc2626"/>
      <circle cx="40" cy="24" r="3" fill="#dc2626"/>
      <circle cx="21" cy="23" r="1" fill="white"/>
      <circle cx="41" cy="23" r="1" fill="white"/>
      <ellipse cx="26" cy="36" rx="1.5" ry="2" fill="#16a34a"/>
      <ellipse cx="34" cy="36" rx="1.5" ry="2" fill="#16a34a"/>
      <path d="M24 42 Q30 46 36 42" stroke="#16a34a" strokeWidth="2" fill="none"/>
      <ellipse cx="30" cy="58" rx="16" ry="10" fill={colors.primary} stroke={colors.accent} strokeWidth="1"/>
      <ellipse cx="30" cy="56" rx="14" ry="5" fill={colors.secondary}/>
      {hasHat && (
        <circle cx="30" cy="4" r="4" fill={colors.secondary} stroke={colors.accent}/>
      )}
    </svg>
  );
}

function SnakeSVG({ colors, hasHat }: AnimalSVGProps) {
  return (
    <svg viewBox="0 0 60 70" className="w-14 h-16 md:w-16 md:h-18">
      <ellipse cx="30" cy="26" rx="16" ry="14" fill="#22c55e" stroke="#16a34a" strokeWidth="1"/>
      <ellipse cx="30" cy="30" rx="10" ry="8" fill="#86efac"/>
      <circle cx="24" cy="24" r="3" fill="#1f2937"/>
      <circle cx="36" cy="24" r="3" fill="#1f2937"/>
      <circle cx="25" cy="23" r="1" fill="white"/>
      <circle cx="37" cy="23" r="1" fill="white"/>
      <path d="M28 32 L30 36 L32 32" fill="#dc2626"/>
      <path d="M20 44 Q10 50 15 58 Q20 66 30 62 Q40 58 45 50" stroke="#22c55e" strokeWidth="6" fill="none" strokeLinecap="round"/>
      <ellipse cx="30" cy="52" rx="12" ry="8" fill={colors.primary} stroke={colors.accent} strokeWidth="1"/>
      <ellipse cx="30" cy="50" rx="10" ry="4" fill={colors.secondary}/>
      {hasHat && (
        <>
          <ellipse cx="30" cy="14" rx="10" ry="4" fill={colors.primary}/>
          <circle cx="30" cy="10" r="3" fill={colors.secondary}/>
        </>
      )}
    </svg>
  );
}

function HorseSVG({ colors, hasHat }: AnimalSVGProps) {
  return (
    <svg viewBox="0 0 60 70" className="w-14 h-16 md:w-16 md:h-18">
      <ellipse cx="10" cy="18" rx="6" ry="8" fill="#92400e" stroke="#78350f" strokeWidth="1"/>
      <ellipse cx="50" cy="18" rx="6" ry="8" fill="#92400e" stroke="#78350f" strokeWidth="1"/>
      <ellipse cx="10" cy="18" rx="3" ry="5" fill="#fda4af"/>
      <ellipse cx="50" cy="18" rx="3" ry="5" fill="#fda4af"/>
      <path d="M24 6 Q30 0 36 6" stroke="#451a03" strokeWidth="4" fill="none"/>
      <path d="M20 10 Q30 4 40 10" stroke="#451a03" strokeWidth="3" fill="none"/>
      <ellipse cx="30" cy="28" rx="18" ry="16" fill="#92400e" stroke="#78350f" strokeWidth="1"/>
      <ellipse cx="30" cy="38" rx="8" ry="10" fill="#fef3c7"/>
      <circle cx="22" cy="26" r="3" fill="#1f2937"/>
      <circle cx="38" cy="26" r="3" fill="#1f2937"/>
      <circle cx="23" cy="25" r="1" fill="white"/>
      <circle cx="39" cy="25" r="1" fill="white"/>
      <ellipse cx="28" cy="42" rx="1" ry="1.5" fill="#78350f"/>
      <ellipse cx="32" cy="42" rx="1" ry="1.5" fill="#78350f"/>
      <ellipse cx="30" cy="58" rx="16" ry="10" fill={colors.primary} stroke={colors.accent} strokeWidth="1"/>
      <ellipse cx="30" cy="56" rx="14" ry="5" fill={colors.secondary}/>
      {hasHat && (
        <>
          <ellipse cx="30" cy="8" rx="10" ry="4" fill={colors.primary}/>
          <circle cx="30" cy="4" r="3" fill={colors.secondary}/>
        </>
      )}
    </svg>
  );
}

function GoatSVG({ colors, hasHat }: AnimalSVGProps) {
  return (
    <svg viewBox="0 0 60 70" className="w-14 h-16 md:w-16 md:h-18">
      <ellipse cx="10" cy="20" rx="6" ry="6" fill="#e5e7eb" stroke="#d1d5db" strokeWidth="1"/>
      <ellipse cx="50" cy="20" rx="6" ry="6" fill="#e5e7eb" stroke="#d1d5db" strokeWidth="1"/>
      <path d="M16 10 Q12 4 8 8" stroke="#a8a29e" strokeWidth="3" strokeLinecap="round"/>
      <path d="M44 10 Q48 4 52 8" stroke="#a8a29e" strokeWidth="3" strokeLinecap="round"/>
      <ellipse cx="30" cy="30" rx="18" ry="16" fill="#e5e7eb" stroke="#d1d5db" strokeWidth="1"/>
      <ellipse cx="30" cy="36" rx="8" ry="6" fill="#fef3c7"/>
      <circle cx="22" cy="28" r="3" fill="#1f2937"/>
      <circle cx="38" cy="28" r="3" fill="#1f2937"/>
      <circle cx="23" cy="27" r="1" fill="white"/>
      <circle cx="39" cy="27" r="1" fill="white"/>
      <ellipse cx="30" cy="38" rx="3" ry="2" fill="#fda4af"/>
      <path d="M30 42 L30 48" stroke="#d1d5db" strokeWidth="2"/>
      <ellipse cx="30" cy="58" rx="16" ry="10" fill={colors.primary} stroke={colors.accent} strokeWidth="1"/>
      <ellipse cx="30" cy="56" rx="14" ry="5" fill={colors.secondary}/>
      {hasHat && (
        <>
          <ellipse cx="30" cy="12" rx="8" ry="3" fill={colors.primary}/>
          <circle cx="30" cy="8" r="3" fill={colors.secondary}/>
        </>
      )}
    </svg>
  );
}

function MonkeySVG({ colors, hasHat }: AnimalSVGProps) {
  return (
    <svg viewBox="0 0 60 70" className="w-14 h-16 md:w-16 md:h-18">
      <circle cx="8" cy="26" r="8" fill="#92400e"/>
      <circle cx="8" cy="26" r="5" fill="#fcd34d"/>
      <circle cx="52" cy="26" r="8" fill="#92400e"/>
      <circle cx="52" cy="26" r="5" fill="#fcd34d"/>
      <ellipse cx="30" cy="28" rx="18" ry="16" fill="#92400e" stroke="#78350f" strokeWidth="1"/>
      <ellipse cx="30" cy="32" rx="12" ry="10" fill="#fcd34d"/>
      <circle cx="22" cy="26" r="3" fill="#1f2937"/>
      <circle cx="38" cy="26" r="3" fill="#1f2937"/>
      <circle cx="23" cy="25" r="1" fill="white"/>
      <circle cx="39" cy="25" r="1" fill="white"/>
      <ellipse cx="30" cy="34" rx="4" ry="3" fill="#d4a574"/>
      <ellipse cx="28" cy="33" rx="1" ry="1.5" fill="#78350f"/>
      <ellipse cx="32" cy="33" rx="1" ry="1.5" fill="#78350f"/>
      <path d="M26 40 Q30 44 34 40" stroke="#78350f" strokeWidth="1.5" fill="none"/>
      <ellipse cx="30" cy="58" rx="16" ry="10" fill={colors.primary} stroke={colors.accent} strokeWidth="1"/>
      <ellipse cx="30" cy="56" rx="14" ry="5" fill={colors.secondary}/>
      {hasHat && (
        <>
          <ellipse cx="30" cy="14" rx="10" ry="4" fill={colors.primary}/>
          <circle cx="30" cy="10" r="3" fill={colors.secondary}/>
        </>
      )}
    </svg>
  );
}

function RoosterSVG({ colors, hasHat }: AnimalSVGProps) {
  return (
    <svg viewBox="0 0 60 70" className="w-14 h-16 md:w-16 md:h-18">
      <path d="M26 8 L30 0 L34 8 L38 2 L36 12" fill="#dc2626"/>
      <ellipse cx="30" cy="28" rx="16" ry="16" fill="#fcd34d" stroke="#f59e0b" strokeWidth="1"/>
      <circle cx="24" cy="24" r="4" fill="white"/>
      <circle cx="36" cy="24" r="4" fill="white"/>
      <circle cx="24" cy="24" r="2" fill="#1f2937"/>
      <circle cx="36" cy="24" r="2" fill="#1f2937"/>
      <path d="M26 32 L30 40 L34 32" fill="#f97316"/>
      <ellipse cx="16" cy="30" rx="3" ry="2" fill="#dc2626"/>
      <ellipse cx="44" cy="30" rx="3" ry="2" fill="#dc2626"/>
      <ellipse cx="30" cy="58" rx="16" ry="10" fill={colors.primary} stroke={colors.accent} strokeWidth="1"/>
      <ellipse cx="30" cy="56" rx="14" ry="5" fill={colors.secondary}/>
      {hasHat && (
        <circle cx="30" cy="6" r="3" fill={colors.secondary} stroke={colors.accent}/>
      )}
    </svg>
  );
}

function DogSVG({ colors, hasHat }: AnimalSVGProps) {
  return (
    <svg viewBox="0 0 60 70" className="w-14 h-16 md:w-16 md:h-18">
      <ellipse cx="8" cy="16" rx="8" ry="12" fill="#92400e"/>
      <ellipse cx="52" cy="16" rx="8" ry="12" fill="#92400e"/>
      <ellipse cx="30" cy="28" rx="18" ry="16" fill="#d4a574" stroke="#92400e" strokeWidth="1"/>
      <ellipse cx="30" cy="34" rx="10" ry="8" fill="#fef3c7"/>
      <circle cx="22" cy="26" r="4" fill="#1f2937"/>
      <circle cx="38" cy="26" r="4" fill="#1f2937"/>
      <circle cx="23" cy="25" r="1.5" fill="white"/>
      <circle cx="39" cy="25" r="1.5" fill="white"/>
      <ellipse cx="30" cy="34" rx="4" ry="3" fill="#1f2937"/>
      <ellipse cx="30" cy="35" rx="2" ry="1" fill="#fda4af"/>
      <path d="M24 40 Q30 44 36 40" stroke="#92400e" strokeWidth="1.5" fill="none"/>
      <ellipse cx="30" cy="58" rx="16" ry="10" fill={colors.primary} stroke={colors.accent} strokeWidth="1"/>
      <ellipse cx="30" cy="56" rx="14" ry="5" fill={colors.secondary}/>
      {hasHat && (
        <>
          <ellipse cx="30" cy="12" rx="10" ry="4" fill={colors.primary}/>
          <circle cx="30" cy="8" r="3" fill={colors.secondary}/>
        </>
      )}
    </svg>
  );
}

function PigSVG({ colors, hasHat }: AnimalSVGProps) {
  return (
    <svg viewBox="0 0 60 70" className="w-14 h-16 md:w-16 md:h-18">
      <ellipse cx="8" cy="22" rx="8" ry="8" fill="#fda4af"/>
      <ellipse cx="52" cy="22" rx="8" ry="8" fill="#fda4af"/>
      <ellipse cx="8" cy="22" rx="4" ry="4" fill="#fb7185"/>
      <ellipse cx="52" cy="22" rx="4" ry="4" fill="#fb7185"/>
      <ellipse cx="30" cy="30" rx="20" ry="18" fill="#fda4af" stroke="#fb7185" strokeWidth="1"/>
      <circle cx="22" cy="26" r="4" fill="#1f2937"/>
      <circle cx="38" cy="26" r="4" fill="#1f2937"/>
      <circle cx="23" cy="25" r="1.5" fill="white"/>
      <circle cx="39" cy="25" r="1.5" fill="white"/>
      <ellipse cx="30" cy="36" rx="8" ry="5" fill="#fb7185"/>
      <ellipse cx="27" cy="35" rx="2" ry="2" fill="#f472b6"/>
      <ellipse cx="33" cy="35" rx="2" ry="2" fill="#f472b6"/>
      <ellipse cx="30" cy="58" rx="16" ry="10" fill={colors.primary} stroke={colors.accent} strokeWidth="1"/>
      <ellipse cx="30" cy="56" rx="14" ry="5" fill={colors.secondary}/>
      {hasHat && (
        <>
          <ellipse cx="30" cy="12" rx="10" ry="4" fill={colors.primary}/>
          <circle cx="30" cy="8" r="3" fill={colors.secondary}/>
        </>
      )}
    </svg>
  );
}
