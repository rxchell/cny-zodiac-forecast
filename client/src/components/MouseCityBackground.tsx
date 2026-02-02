import { motion } from "framer-motion";

export default function MouseCityBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Sky gradient - lighter, warmer */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-200 via-orange-200 to-orange-300" />
      
      {/* Distant mountains/hills */}
      <div className="absolute bottom-[40%] left-0 right-0">
        <svg viewBox="0 0 400 60" className="w-full h-20 opacity-30" preserveAspectRatio="none">
          <path d="M0,60 Q50,20 100,40 Q150,10 200,35 Q250,5 300,30 Q350,15 400,45 L400,60 Z" fill="#c2410c" />
        </svg>
      </div>
      <div className="absolute bottom-[35%] left-0 right-0">
        <svg viewBox="0 0 400 50" className="w-full h-16 opacity-20" preserveAspectRatio="none">
          <path d="M0,50 Q40,25 80,35 Q120,15 160,30 Q200,10 240,25 Q280,5 320,20 Q360,10 400,30 L400,50 Z" fill="#ea580c" />
        </svg>
      </div>
      
      {/* Floating clouds */}
      <motion.div 
        className="absolute top-[8%] left-[5%]"
        animate={{ x: [0, 20, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      >
        <Cloud size="lg" />
      </motion.div>
      <motion.div 
        className="absolute top-[12%] right-[10%]"
        animate={{ x: [0, -15, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      >
        <Cloud size="md" />
      </motion.div>
      <motion.div 
        className="absolute top-[5%] left-[40%]"
        animate={{ x: [0, 10, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      >
        <Cloud size="sm" />
      </motion.div>
      
      {/* Ground/grass area - extends higher to be behind mice */}
      <div className="absolute bottom-0 left-0 right-0 h-[75%] bg-gradient-to-t from-amber-600 via-amber-500 to-amber-400" />
      
      {/* Main cobblestone walkways - positioned behind where mice walk */}
      <div className="absolute bottom-0 left-0 right-0 h-[70%]">
        <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="none">
          {/* Upper horizontal path - where top mice walk */}
          <path 
            d="M-20,80 Q100,70 200,85 Q300,100 420,75" 
            fill="none" 
            stroke="#92400e" 
            strokeWidth="30"
            strokeLinecap="round"
          />
          <path 
            d="M-20,80 Q100,70 200,85 Q300,100 420,75" 
            fill="none" 
            stroke="#78350f" 
            strokeWidth="24"
            strokeLinecap="round"
            strokeDasharray="6 10"
          />
          
          {/* Middle winding path */}
          <path 
            d="M-20,150 Q80,130 150,160 Q220,190 300,155 Q380,120 420,145" 
            fill="none" 
            stroke="#92400e" 
            strokeWidth="35"
            strokeLinecap="round"
          />
          <path 
            d="M-20,150 Q80,130 150,160 Q220,190 300,155 Q380,120 420,145" 
            fill="none" 
            stroke="#78350f" 
            strokeWidth="28"
            strokeLinecap="round"
            strokeDasharray="8 12"
          />
          
          {/* Lower path - where bottom mice walk */}
          <path 
            d="M-20,240 Q100,220 200,250 Q300,280 420,240" 
            fill="none" 
            stroke="#92400e" 
            strokeWidth="32"
            strokeLinecap="round"
          />
          <path 
            d="M-20,240 Q100,220 200,250 Q300,280 420,240" 
            fill="none" 
            stroke="#78350f" 
            strokeWidth="26"
            strokeLinecap="round"
            strokeDasharray="7 11"
          />
          
          {/* Connecting vertical paths */}
          <path 
            d="M100,60 Q90,120 110,180 Q130,240 100,300" 
            fill="none" 
            stroke="#92400e" 
            strokeWidth="20"
            strokeLinecap="round"
          />
          <path 
            d="M300,50 Q320,110 290,170 Q260,230 300,300" 
            fill="none" 
            stroke="#92400e" 
            strokeWidth="20"
            strokeLinecap="round"
          />
        </svg>
      </div>
      
      {/* CNY Houses - positioned behind where mice walk */}
      {/* Mandarin Orange House - top left area */}
      <div className="absolute top-[18%] left-[2%] transform scale-[0.5] md:scale-[0.65]">
        <MandarinHouse />
      </div>
      
      {/* Mahjong Tile House - top right */}
      <div className="absolute top-[15%] right-[3%] transform scale-[0.5] md:scale-[0.65]">
        <MahjongHouse />
      </div>
      
      {/* Lantern House - center top */}
      <div className="absolute top-[12%] left-[42%] transform scale-[0.4] md:scale-50">
        <LanternHouse />
      </div>
      
      {/* Red Packet House - mid left */}
      <div className="absolute top-[35%] left-[8%] transform scale-[0.4] md:scale-50">
        <RedPacketHouse />
      </div>
      
      {/* Dumpling House - mid right */}
      <div className="absolute top-[32%] right-[6%] transform scale-[0.35] md:scale-[0.45]">
        <DumplingHouse />
      </div>
      
      {/* Additional houses for depth */}
      <div className="absolute top-[50%] left-[25%] transform scale-[0.3] md:scale-[0.4]">
        <MandarinHouse />
      </div>
      <div className="absolute top-[55%] right-[22%] transform scale-[0.3] md:scale-[0.4]">
        <LanternHouse />
      </div>
      
      {/* Decorative elements */}
      {/* Small bushes/grass tufts */}
      {[...Array(8)].map((_, i) => (
        <div
          key={`bush-${i}`}
          className="absolute"
          style={{
            bottom: `${8 + (i % 3) * 8}%`,
            left: `${10 + i * 12}%`,
          }}
        >
          <div className="w-6 h-4 bg-green-600 rounded-full opacity-60" />
          <div className="w-4 h-3 bg-green-500 rounded-full -mt-2 ml-1 opacity-70" />
        </div>
      ))}
      
      {/* Small flowers */}
      {[...Array(12)].map((_, i) => (
        <div
          key={`flower-${i}`}
          className="absolute"
          style={{
            bottom: `${5 + (i % 4) * 5}%`,
            left: `${5 + i * 8}%`,
          }}
        >
          <div className={`w-2 h-2 rounded-full ${i % 3 === 0 ? 'bg-pink-400' : i % 3 === 1 ? 'bg-yellow-300' : 'bg-red-400'}`} />
        </div>
      ))}
      
      {/* Warm sunlight overlay */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-radial from-yellow-200/40 via-orange-200/20 to-transparent rounded-full blur-3xl" />
      
      {/* Gentle vignette for depth */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-amber-900/20" />
    </div>
  );
}

// Cloud component
function Cloud({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizeClasses = {
    sm: "w-16",
    md: "w-24",
    lg: "w-32",
  };
  
  return (
    <div className={`${sizeClasses[size]} relative`}>
      <div className="flex items-end">
        <div className="w-1/3 h-6 bg-white/70 rounded-full" />
        <div className="w-1/2 h-10 bg-white/80 rounded-full -ml-2" />
        <div className="w-1/3 h-7 bg-white/70 rounded-full -ml-3" />
      </div>
    </div>
  );
}

// Mandarin Orange shaped house
function MandarinHouse() {
  return (
    <div className="relative w-20 h-24">
      {/* Orange body */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-18 h-16 bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600 rounded-full border-2 border-orange-700">
        {/* Segments */}
        <div className="absolute top-2 left-1/2 w-[1px] h-12 bg-orange-700/30" />
        <div className="absolute top-3 left-1/4 w-[1px] h-10 bg-orange-700/20 rotate-12" />
        <div className="absolute top-3 right-1/4 w-[1px] h-10 bg-orange-700/20 -rotate-12" />
      </div>
      
      {/* Leaf/stem on top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2">
        <div className="w-3 h-4 bg-green-600 rounded-full rotate-12" />
        <div className="w-3 h-4 bg-green-500 rounded-full -rotate-12 -mt-3 ml-1" />
      </div>
      
      {/* Door */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-7 bg-red-800 rounded-t-full border border-red-900">
        <div className="absolute top-3 right-1 w-1 h-1 bg-yellow-400 rounded-full" />
      </div>
      
      {/* Windows */}
      <div className="absolute bottom-6 left-2 w-3 h-3 bg-yellow-200 rounded-sm border border-orange-700" />
      <div className="absolute bottom-6 right-3 w-3 h-3 bg-yellow-200 rounded-sm border border-orange-700" />
    </div>
  );
}

// Mahjong Tile shaped house
function MahjongHouse() {
  return (
    <div className="relative w-16 h-24">
      {/* Tile body */}
      <div className="absolute bottom-0 w-full h-20 bg-gradient-to-b from-emerald-100 via-white to-emerald-50 rounded-md border-2 border-emerald-700 shadow-lg">
        {/* Mahjong character/symbol */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 text-2xl font-bold text-red-600">
          發
        </div>
        
        {/* Door at bottom */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-6 bg-red-700 rounded-t-sm border border-red-800">
          <div className="absolute top-2 right-0.5 w-1 h-1 bg-yellow-400 rounded-full" />
        </div>
      </div>
      
      {/* Roof overhang */}
      <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-[110%] h-3 bg-gradient-to-b from-red-600 to-red-700 rounded-t-md" />
      
      {/* Small lantern */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-3 h-4 bg-red-500 rounded-full border border-red-700">
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-yellow-400 rounded-full" />
      </div>
    </div>
  );
}

// Lantern shaped house
function LanternHouse() {
  return (
    <div className="relative w-14 h-20">
      {/* Top cap */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-3 bg-gradient-to-b from-yellow-500 to-yellow-600 rounded-t-md" />
      
      {/* Lantern body */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-14 bg-gradient-to-b from-red-500 via-red-600 to-red-700 rounded-[40%] border-2 border-red-800">
        {/* Horizontal lines */}
        <div className="absolute top-3 left-0 right-0 h-[1px] bg-yellow-500/50" />
        <div className="absolute top-7 left-0 right-0 h-[1px] bg-yellow-500/50" />
        <div className="absolute top-11 left-0 right-0 h-[1px] bg-yellow-500/50" />
        
        {/* Door */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-5 bg-yellow-600 rounded-t-full border border-yellow-700">
          <div className="absolute top-2 right-0.5 w-0.5 h-0.5 bg-red-800 rounded-full" />
        </div>
      </div>
      
      {/* Bottom tassels */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-1">
        <div className="w-1 h-3 bg-yellow-500 rounded-b-full" />
        <div className="w-1 h-4 bg-yellow-500 rounded-b-full" />
        <div className="w-1 h-3 bg-yellow-500 rounded-b-full" />
      </div>
    </div>
  );
}

// Red Packet (Hongbao) shaped house
function RedPacketHouse() {
  return (
    <div className="relative w-12 h-16">
      {/* Envelope body */}
      <div className="absolute bottom-0 w-full h-14 bg-gradient-to-b from-red-500 to-red-700 rounded-md border border-red-800">
        {/* Gold circle decoration */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-5 h-5 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full border border-yellow-700 flex items-center justify-center">
          <span className="text-[8px] text-red-700 font-bold">福</span>
        </div>
        
        {/* Door */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-4 bg-yellow-600 rounded-t-sm">
          <div className="absolute top-1.5 right-0.5 w-0.5 h-0.5 bg-red-800 rounded-full" />
        </div>
      </div>
      
      {/* Flap on top */}
      <div className="absolute -top-1 left-0 w-full h-4 bg-gradient-to-b from-red-600 to-red-500 rounded-t-md" style={{ clipPath: 'polygon(0 100%, 50% 0, 100% 100%)' }} />
    </div>
  );
}

// Dumpling shaped house
function DumplingHouse() {
  return (
    <div className="relative w-20 h-14">
      {/* Dumpling body */}
      <div className="absolute bottom-0 w-full h-10 bg-gradient-to-b from-amber-100 via-amber-200 to-amber-300 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] border border-amber-400">
        {/* Pleats on top */}
        <div className="absolute top-0 left-0 right-0 flex justify-center gap-0.5">
          {[...Array(7)].map((_, i) => (
            <div key={i} className="w-1.5 h-2 bg-amber-300 rounded-t-full border-t border-amber-400" />
          ))}
        </div>
        
        {/* Door */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-5 bg-red-700 rounded-t-full border border-red-800">
          <div className="absolute top-2 right-0.5 w-0.5 h-0.5 bg-yellow-400 rounded-full" />
        </div>
      </div>
      
      {/* Steam from chimney */}
      <motion.div 
        className="absolute -top-2 left-1/2 -translate-x-1/2"
        animate={{ y: [-2, -5, -2], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-2 h-2 bg-white/40 rounded-full blur-sm" />
      </motion.div>
    </div>
  );
}
