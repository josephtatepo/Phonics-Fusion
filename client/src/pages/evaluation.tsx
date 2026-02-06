import { useState } from "react";
import { Layout } from "@/components/layout";
import { SonicCard } from "@/components/SonicCard";
import { SONIC_CARDS } from "@/lib/data";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, ArrowRight, RefreshCcw } from "lucide-react";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";

export default function Evaluation() {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [score, setScore] = useState(0);

  // Take a random subset for the quiz
  const [quizCards] = useState(() => 
    [...SONIC_CARDS].sort(() => 0.5 - Math.random()).slice(0, 5)
  );

  const currentCard = quizCards[currentIndex];

  const handleAnswer = (correct: boolean) => {
    if (correct) {
      setScore(s => s + 1);
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#FFA500', '#FFD700', '#4CAF50']
      });
    }

    if (currentIndex < quizCards.length - 1) {
      setTimeout(() => setCurrentIndex(c => c + 1), 500);
    } else {
      setIsCompleted(true);
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 }
      });
    }
  };

  const restart = () => {
    setCurrentIndex(0);
    setScore(0);
    setIsCompleted(false);
  };

  return (
    <Layout>
      <div className="max-w-md mx-auto pt-4">
        <header className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-fredoka font-bold">{t("quiz.title")}</h2>
          <div className="px-4 py-1 bg-white rounded-full font-bold text-sm shadow-sm border">
            {currentIndex + 1} / {quizCards.length}
          </div>
        </header>

        <AnimatePresence mode="wait">
          {!isCompleted ? (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col items-center gap-8"
            >
              <div className="text-center space-y-2">
                <p className="text-xl font-medium text-muted-foreground">
                  {t("quiz.question")}
                </p>
              </div>

              <SonicCard 
                key={currentCard.id}
                {...currentCard}
                size="lg"
                className="shadow-2xl"
              />

              <div className="grid grid-cols-2 gap-4 w-full mt-8">
                <Button 
                  onClick={() => handleAnswer(false)}
                  className="h-16 rounded-2xl bg-white hover:bg-red-50 text-red-500 border-2 border-transparent hover:border-red-200 text-lg font-bold shadow-sm hover:shadow-md transition-all active:scale-95"
                >
                  <X className="w-6 h-6 mr-2" />
                  {t("quiz.help")}
                </Button>
                <Button 
                  onClick={() => handleAnswer(true)}
                  className="h-16 rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground border-b-4 border-black/10 active:border-b-0 active:translate-y-1 text-lg font-bold shadow-lg transition-all"
                >
                  <Check className="w-6 h-6 mr-2" />
                  {t("quiz.know_it")}
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center bg-white p-8 rounded-3xl shadow-xl border border-border"
            >
              <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                🏆
              </div>
              <h3 className="text-3xl font-fredoka font-bold mb-2">{t("quiz.awesome")}</h3>
              <p className="text-muted-foreground text-lg mb-8">
                {t("quiz.mastered")} <span className="text-primary font-bold">{score}</span> {t("quiz.out_of")} {quizCards.length} {t("quiz.sounds")}!
              </p>
              
              <Button 
                onClick={restart} 
                className="w-full h-14 rounded-xl text-lg font-bold"
              >
                <RefreshCcw className="w-5 h-5 mr-2" />
                {t("quiz.play_again")}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}
