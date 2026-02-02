interface IconProps {
  className?: string;
}

export function TreasureChestIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Chest body */}
      <rect x="8" y="28" width="48" height="28" rx="4" fill="url(#chestBodyGradient)" stroke="#92400E" strokeWidth="2"/>
      {/* Chest lid */}
      <path d="M8 28C8 20 16 12 32 12C48 12 56 20 56 28H8Z" fill="url(#chestLidGradient)" stroke="#92400E" strokeWidth="2"/>
      {/* Metal bands */}
      <rect x="8" y="26" width="48" height="4" fill="#FCD34D"/>
      <rect x="28" y="12" width="8" height="44" fill="#FCD34D" opacity="0.6"/>
      {/* Lock */}
      <circle cx="32" cy="38" r="6" fill="#FCD34D" stroke="#B45309" strokeWidth="2"/>
      <rect x="30" y="38" width="4" height="8" fill="#FCD34D" stroke="#B45309" strokeWidth="1"/>
      {/* Sparkles */}
      <circle cx="20" cy="20" r="2" fill="#FEF3C7"/>
      <circle cx="44" cy="18" r="2" fill="#FEF3C7"/>
      <circle cx="16" cy="40" r="1.5" fill="#FEF3C7"/>
      <circle cx="48" cy="42" r="1.5" fill="#FEF3C7"/>
      <defs>
        <linearGradient id="chestBodyGradient" x1="8" y1="28" x2="56" y2="56">
          <stop offset="0%" stopColor="#A16207"/>
          <stop offset="50%" stopColor="#854D0E"/>
          <stop offset="100%" stopColor="#713F12"/>
        </linearGradient>
        <linearGradient id="chestLidGradient" x1="8" y1="12" x2="56" y2="28">
          <stop offset="0%" stopColor="#CA8A04"/>
          <stop offset="50%" stopColor="#A16207"/>
          <stop offset="100%" stopColor="#854D0E"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CuteRatIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="38" rx="20" ry="16" fill="url(#ratBodyGradient)"/>
      <circle cx="32" cy="28" r="14" fill="url(#ratHeadGradient)"/>
      <ellipse cx="20" cy="18" rx="8" ry="10" fill="#F9A8D4"/>
      <ellipse cx="20" cy="18" rx="5" ry="7" fill="#FDF2F8"/>
      <ellipse cx="44" cy="18" rx="8" ry="10" fill="#F9A8D4"/>
      <ellipse cx="44" cy="18" rx="5" ry="7" fill="#FDF2F8"/>
      <circle cx="26" cy="26" r="3" fill="#1F2937"/>
      <circle cx="38" cy="26" r="3" fill="#1F2937"/>
      <circle cx="27" cy="25" r="1" fill="white"/>
      <circle cx="39" cy="25" r="1" fill="white"/>
      <ellipse cx="32" cy="32" rx="3" ry="2" fill="#F9A8D4"/>
      <path d="M28 35 Q32 38 36 35" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <line x1="18" y1="30" x2="8" y2="28" stroke="#9CA3AF" strokeWidth="1" strokeLinecap="round"/>
      <line x1="18" y1="32" x2="8" y2="32" stroke="#9CA3AF" strokeWidth="1" strokeLinecap="round"/>
      <line x1="18" y1="34" x2="8" y2="36" stroke="#9CA3AF" strokeWidth="1" strokeLinecap="round"/>
      <line x1="46" y1="30" x2="56" y2="28" stroke="#9CA3AF" strokeWidth="1" strokeLinecap="round"/>
      <line x1="46" y1="32" x2="56" y2="32" stroke="#9CA3AF" strokeWidth="1" strokeLinecap="round"/>
      <line x1="46" y1="34" x2="56" y2="36" stroke="#9CA3AF" strokeWidth="1" strokeLinecap="round"/>
      <path d="M50 42 Q56 50 52 58" stroke="#D1D5DB" strokeWidth="3" strokeLinecap="round" fill="none"/>
      <defs>
        <linearGradient id="ratBodyGradient" x1="12" y1="22" x2="52" y2="54">
          <stop offset="0%" stopColor="#E5E7EB"/>
          <stop offset="100%" stopColor="#9CA3AF"/>
        </linearGradient>
        <linearGradient id="ratHeadGradient" x1="18" y1="14" x2="46" y2="42">
          <stop offset="0%" stopColor="#F3F4F6"/>
          <stop offset="100%" stopColor="#D1D5DB"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

export function RedPacketIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="12" y="8" width="40" height="48" rx="4" fill="#DC2626" stroke="#FCD34D" strokeWidth="2"/>
      <rect x="12" y="8" width="40" height="20" rx="4" fill="#B91C1C"/>
      <circle cx="32" cy="28" r="10" fill="#FCD34D"/>
      <path d="M32 22v12M26 28h12" stroke="#DC2626" strokeWidth="2" strokeLinecap="round"/>
      <rect x="28" y="4" width="8" height="8" rx="2" fill="#FCD34D"/>
    </svg>
  );
}

export function GoldIngotIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 40L16 24H48L56 40L48 48H16L8 40Z" fill="url(#goldGradient)" stroke="#B45309" strokeWidth="2"/>
      <path d="M16 24L24 32H40L48 24" fill="#FCD34D" stroke="#B45309" strokeWidth="1"/>
      <ellipse cx="32" cy="36" rx="12" ry="4" fill="#F59E0B" opacity="0.5"/>
      <defs>
        <linearGradient id="goldGradient" x1="8" y1="24" x2="56" y2="48">
          <stop offset="0%" stopColor="#FDE047"/>
          <stop offset="50%" stopColor="#FBBF24"/>
          <stop offset="100%" stopColor="#F59E0B"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

export function JadeLeafIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 8C20 16 12 28 12 40C12 52 20 56 32 56C44 56 52 52 52 40C52 28 44 16 32 8Z" fill="url(#jadeGradient)" stroke="#166534" strokeWidth="2"/>
      <path d="M32 16V48" stroke="#166534" strokeWidth="2" strokeLinecap="round"/>
      <path d="M32 24C24 28 20 36 24 44" stroke="#166534" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <path d="M32 24C40 28 44 36 40 44" stroke="#166534" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <defs>
        <linearGradient id="jadeGradient" x1="12" y1="8" x2="52" y2="56">
          <stop offset="0%" stopColor="#86EFAC"/>
          <stop offset="50%" stopColor="#4ADE80"/>
          <stop offset="100%" stopColor="#22C55E"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

export function RedKnotHeartIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 56L12 36C4 28 4 16 14 12C24 8 32 16 32 16C32 16 40 8 50 12C60 16 60 28 52 36L32 56Z" fill="url(#heartGradient)" stroke="#991B1B" strokeWidth="2"/>
      <path d="M24 24C20 28 20 32 24 36L32 44L40 36C44 32 44 28 40 24" stroke="#FEE2E2" strokeWidth="2" strokeLinecap="round" fill="none"/>
      <circle cx="28" cy="20" r="3" fill="#FEE2E2" opacity="0.6"/>
      <defs>
        <linearGradient id="heartGradient" x1="12" y1="12" x2="52" y2="56">
          <stop offset="0%" stopColor="#FB7185"/>
          <stop offset="50%" stopColor="#EF4444"/>
          <stop offset="100%" stopColor="#DC2626"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

export function PaintFanIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 56L8 20C8 12 16 8 32 8C48 8 56 12 56 20L32 56Z" fill="url(#fanGradient)" stroke="#7C3AED" strokeWidth="2"/>
      <path d="M32 56L16 24" stroke="#C4B5FD" strokeWidth="1.5"/>
      <path d="M32 56L24 20" stroke="#C4B5FD" strokeWidth="1.5"/>
      <path d="M32 56L32 16" stroke="#C4B5FD" strokeWidth="1.5"/>
      <path d="M32 56L40 20" stroke="#C4B5FD" strokeWidth="1.5"/>
      <path d="M32 56L48 24" stroke="#C4B5FD" strokeWidth="1.5"/>
      <circle cx="32" cy="12" r="4" fill="#FCD34D"/>
      <defs>
        <linearGradient id="fanGradient" x1="8" y1="8" x2="56" y2="56">
          <stop offset="0%" stopColor="#F472B6"/>
          <stop offset="33%" stopColor="#A78BFA"/>
          <stop offset="66%" stopColor="#60A5FA"/>
          <stop offset="100%" stopColor="#34D399"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

export function LuckyDiceIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="48" height="48" rx="8" fill="url(#diceGradient)" stroke="#B91C1C" strokeWidth="2"/>
      <circle cx="20" cy="20" r="4" fill="#FEFCE8"/>
      <circle cx="44" cy="20" r="4" fill="#FEFCE8"/>
      <circle cx="32" cy="32" r="4" fill="#FEFCE8"/>
      <circle cx="20" cy="44" r="4" fill="#FEFCE8"/>
      <circle cx="44" cy="44" r="4" fill="#FEFCE8"/>
      <defs>
        <linearGradient id="diceGradient" x1="8" y1="8" x2="56" y2="56">
          <stop offset="0%" stopColor="#EF4444"/>
          <stop offset="100%" stopColor="#DC2626"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CoinIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" fill="#FCD34D" stroke="#B45309" strokeWidth="1.5"/>
      <rect x="8" y="8" width="8" height="8" rx="1" fill="#B45309" opacity="0.3"/>
    </svg>
  );
}
