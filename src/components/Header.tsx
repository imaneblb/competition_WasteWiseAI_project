import { Leaf, Sparkles, Recycle, Scan, Cpu, Zap, Award } from "lucide-react";

const Header = () => {
  return (
    <header className="relative bg-black/95 py-8 px-4 shadow-2xl border-b border-green-500/30">
      {/* Neon glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 via-transparent to-emerald-500/5"></div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
      
      <div className="relative container mx-auto flex flex-col items-center gap-3">
        <div className="flex items-center gap-4 flex-wrap justify-center">
          {/* Animated logo container */}
          <div className="relative">
            <div className="absolute inset-0 bg-green-500 rounded-full blur-md animate-pulse"></div>
            <div className="relative bg-gradient-to-br from-gray-900 to-black rounded-full p-2 border border-green-500/50">
              <img 
                src="/logo.png" 
                alt="WasteWiseAI Logo" 
                className="h-14 w-14 object-contain"
              />
            </div>
          </div>
          
          {/* Neon text effect */}
          <h1 className="text-4xl md:text-5xl font-black tracking-tight">
            <span className="text-white drop-shadow-[0_0_10px_rgba(34,197,94,0.5)]">
              Waste<span className="text-green-400">Wise</span>AI
            </span>
          </h1>
          
          
        </div>
        
        {/* Tech-style subtitle */}
        <div className="bg-green-500/10 backdrop-blur-sm border border-green-500/30 rounded-full px-6 py-2">
          <p className="text-green-300 text-sm md:text-base font-mono tracking-wide">
             Scan Your Waste → Know if it's Fertilizer, Treatable, or Not
          </p>
        </div>

      </div>
    </header>
  );
};

export default Header;