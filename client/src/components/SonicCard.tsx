import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePhonicsAudio } from "@/hooks/use-phonics-audio";
import { useLanguage } from "@/lib/i18n";

interface SonicCardProps {
  id?: string;
  letter: string;
  sound: string;
  soundFr?: string;
  color: string;
  difficulty: number;
  onPlay?: () => void;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export function SonicCard({ 
  id,
  letter, 
  sound, 
  soundFr,
  color, 
  difficulty, 
  onPlay, 
  className,
  size = "md" 
}: SonicCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const { playSound } = usePhonicsAudio();
  const { language } = useLanguage();

  const handlePlay = () => {
    if (isPlaying) return;
    
    setIsPlaying(true);
    
    const activeSound = language === "fr" && soundFr ? soundFr : sound;
    playSound(activeSound, id || letter.toLowerCase());
    
    onPlay?.();

    // Visual duration (sync roughly with speech)
    setTimeout(() => {
      setIsPlaying(false);
    }, 1500);

    // Trigger slight haptic if on mobile (not supported in all browsers but good to have)
    if (navigator.vibrate) navigator.vibrate(50);
  };

  const sizeClasses = {
    sm: "w-24 h-32 text-4xl",
    md: "w-32 h-40 text-5xl",
    lg: "w-48 h-64 text-8xl",
    xl: "w-64 h-80 text-9xl",
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05, rotate: [-1, 1, -1, 0] }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "relative flex flex-col items-center justify-center rounded-3xl shadow-lg cursor-pointer select-none transition-colors border-b-8 border-black/10 active:border-b-0 active:translate-y-2",
        color,
        sizeClasses[size],
        className
      )}
      onClick={handlePlay}
    >
      {/* Star Rating for Difficulty */}
      <div className="absolute top-3 right-3 flex gap-0.5">
        {Array.from({ length: difficulty }).map((_, i) => (
          <Star key={i} className="w-3 h-3 text-yellow-500 fill-yellow-500" />
        ))}
      </div>

      {/* Main Letter */}
      <motion.span 
        className="font-fredoka font-bold drop-shadow-sm text-foreground/80"
        animate={isPlaying ? { scale: [1, 1.2, 1], color: ["currentColor", "#2563EB", "currentColor"] } : {}}
        transition={{ duration: 0.5 }}
      >
        {letter}
      </motion.span>

      {/* Sound Visualizer / Speaker */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
        <AnimatePresence mode="wait">
          {isPlaying ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              className="flex gap-1 items-end h-6"
            >
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="w-1.5 bg-current rounded-full"
                  animate={{ height: [8, 24, 8] }}
                  transition={{ 
                    duration: 0.6, 
                    repeat: Infinity, 
                    delay: i * 0.1 
                  }}
                />
              ))}
            </motion.div>
          ) : (
            <Volume2 className="w-6 h-6 opacity-40" />
          )}
        </AnimatePresence>
      </div>
      
      {/* Background decoration */}
      <div className="absolute inset-0 rounded-3xl bg-white/10 opacity-0 hover:opacity-100 transition-opacity pointer-events-none" />
    </motion.div>
  );
}
