import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, Star, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePhonicsAudio } from "@/hooks/use-phonics-audio";
import { useLanguage } from "@/lib/i18n";
import { wordImages } from "@/lib/wordImages";

interface SonicCardProps {
  id?: string;
  letter: string;
  sound: string;
  soundFr?: string;
  color: string;
  difficulty: number;
  exampleWord?: string;
  exampleWordFr?: string;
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
  exampleWord,
  exampleWordFr,
  onPlay, 
  className,
  size = "md" 
}: SonicCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const { playSound } = usePhonicsAudio();
  const { language } = useLanguage();

  const handlePlay = (e: React.MouseEvent) => {
    if (isPlaying || isFlipped) return;
    
    setIsPlaying(true);
    
    const activeSound = language === "fr" && soundFr ? soundFr : sound;
    playSound(activeSound, id || letter.toLowerCase());
    
    onPlay?.();

    setTimeout(() => {
      setIsPlaying(false);
    }, 1500);

    if (navigator.vibrate) navigator.vibrate(50);
  };

  const activeWord = language === "fr" && exampleWordFr ? exampleWordFr : exampleWord;

  const handleFlip = (e: React.MouseEvent) => {
    e.stopPropagation();
    const flippingToBack = !isFlipped;
    setIsFlipped(flippingToBack);
    if (navigator.vibrate) navigator.vibrate(30);

    if (flippingToBack && activeWord) {
      setTimeout(() => {
        playSound(activeWord, `word_${language}_${id || letter.toLowerCase()}`);
      }, 400);
    }
  };

  const sizeClasses = {
    sm: "w-24 h-32",
    md: "w-32 h-40",
    lg: "w-48 h-64",
    xl: "w-64 h-80",
  };

  const letterSizes = {
    sm: "text-4xl",
    md: "text-5xl",
    lg: "text-8xl",
    xl: "text-9xl",
  };

  const wordTextSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-3xl",
    xl: "text-4xl",
  };

  const imageSizes = {
    sm: "w-12 h-12",
    md: "w-16 h-16",
    lg: "w-28 h-28",
    xl: "w-36 h-36",
  };

  const flipIconSizes = {
    sm: "w-3 h-3",
    md: "w-4 h-4",
    lg: "w-5 h-5",
    xl: "w-6 h-6",
  };

  const imageUrl = id ? wordImages[id] : undefined;

  return (
    <div className={cn("perspective-1000", sizeClasses[size], className)} style={{ perspective: "1000px" }}>
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        {/* Front Face */}
        <motion.div
          className={cn(
            "absolute inset-0 flex flex-col items-center justify-center rounded-3xl shadow-lg cursor-pointer select-none border-b-8 border-black/10 active:border-b-0 active:translate-y-2",
            color
          )}
          style={{ backfaceVisibility: "hidden" }}
          whileHover={{ scale: 1.05, rotate: [-1, 1, -1, 0] }}
          whileTap={{ scale: 0.95 }}
          onClick={handlePlay}
          data-testid={`card-front-${id}`}
        >
          {/* Flip Button */}
          {exampleWord && (
            <button
              onClick={handleFlip}
              className="absolute top-2 left-2 p-1.5 rounded-full bg-white/30 hover:bg-white/50 transition-colors z-10"
              data-testid={`button-flip-${id}`}
            >
              <RotateCcw className={cn(flipIconSizes[size], "opacity-50")} />
            </button>
          )}

          {/* Star Rating */}
          <div className="absolute top-3 right-3 flex gap-0.5">
            {Array.from({ length: difficulty }).map((_, i) => (
              <Star key={i} className="w-3 h-3 text-yellow-500 fill-yellow-500" />
            ))}
          </div>

          {/* Main Letter */}
          <motion.span 
            className={cn("font-fredoka font-bold drop-shadow-sm text-foreground/80", letterSizes[size])}
            animate={isPlaying ? { scale: [1, 1.2, 1], color: ["currentColor", "#2563EB", "currentColor"] } : {}}
            transition={{ duration: 0.5 }}
          >
            {letter}
          </motion.span>

          {/* Sound Visualizer */}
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

          <div className="absolute inset-0 rounded-3xl bg-white/10 opacity-0 hover:opacity-100 transition-opacity pointer-events-none" />
        </motion.div>

        {/* Back Face */}
        <motion.div
          className={cn(
            "absolute inset-0 flex flex-col items-center justify-center rounded-3xl shadow-lg cursor-pointer select-none border-b-8 border-black/10 gap-2",
            color
          )}
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          data-testid={`card-back-${id}`}
        >
          {/* Flip Back Button */}
          <button
            onClick={handleFlip}
            className="absolute top-2 left-2 p-1.5 rounded-full bg-white/30 hover:bg-white/50 transition-colors z-10"
            data-testid={`button-flipback-${id}`}
          >
            <RotateCcw className={cn(flipIconSizes[size], "opacity-50")} />
          </button>

          {/* Example Image */}
          {imageUrl && (
            <img
              src={imageUrl}
              alt={activeWord}
              className={cn("rounded-2xl object-cover", imageSizes[size])}
              data-testid={`img-word-${id}`}
            />
          )}

          {/* Example Word */}
          {activeWord && (
            <span
              className={cn("font-fredoka font-bold capitalize text-foreground/80", wordTextSizes[size])}
              data-testid={`text-word-${id}`}
            >
              {activeWord}
            </span>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
