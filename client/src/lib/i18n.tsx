import { createContext, useContext, useState, ReactNode, useEffect } from "react";

type Language = "en" | "fr";

interface Translations {
  [key: string]: {
    en: string;
    fr: string;
  };
}

export const translations: Translations = {
  // Navigation
  "nav.play": { en: "Play", fr: "Jouer" },
  "nav.quiz": { en: "Quiz", fr: "Quiz" },
  "nav.parents": { en: "Parents", fr: "Parents" },

  // Dashboard
  "dashboard.welcome": { en: "Hi, Superstar! 👋", fr: "Coucou, Super Champion ! 👋" },
  "dashboard.subtitle": { en: "Let's make some noise today!", fr: "Faisons du bruit aujourd'hui !" },
  "dashboard.no_sounds": { en: "No sounds found!", fr: "Aucun son trouvé !" },
  "category.all": { en: "All Sounds", fr: "Tous les sons" },
  "category.vowel": { en: "Vowels", fr: "Voyelles" },
  "category.consonant": { en: "Consonants", fr: "Consonnes" },
  "category.blend": { en: "Blends", fr: "Sons complexes" },
  "category.digraph": { en: "Digraphs", fr: "Digraphes" },
  "category.vowel_team": { en: "Vowel Teams", fr: "Équipes de voyelles" },
  "category.r_controlled": { en: "R-Controlled", fr: "R-contrôlé" },

  // Evaluation
  "quiz.title": { en: "Quiz Time!", fr: "C'est l'heure du Quiz !" },
  "quiz.question": { en: "What sound does this make?", fr: "Quel son ça fait ?" },
  "quiz.help": { en: "Help", fr: "Aide" },
  "quiz.know_it": { en: "I Know It!", fr: "Je le sais !" },
  "quiz.awesome": { en: "Awesome Job!", fr: "Super Travail !" },
  "quiz.mastered": { en: "You mastered", fr: "Tu as maîtrisé" },
  "quiz.out_of": { en: "out of", fr: "sur" },
  "quiz.sounds": { en: "sounds", fr: "sons" },
  "quiz.play_again": { en: "Play Again", fr: "Rejouer" },

  // Parents
  "parents.title": { en: "Parent Dashboard", fr: "Tableau de bord Parents" },
  "parents.subtitle": { en: "Track your child's phonics journey.", fr: "Suivez le parcours phonique de votre enfant." },
  "parents.total_mastered": { en: "Total Mastered", fr: "Total Maîtrisé" },
  "parents.mastered_week": { en: "Cards mastered this week", fr: "Cartes maîtrisées cette semaine" },
  "parents.focus_areas": { en: "Focus Areas", fr: "À Travailler" },
  "parents.recommended": { en: "Recommended for practice", fr: "Recommandé pour s'entraîner" },
  "parents.daily_streak": { en: "Daily Streak", fr: "Série du Jour" },
  "parents.days": { en: "days", fr: "jours" },
  "parents.keep_it_up": { en: "Keep it up!", fr: "Continue comme ça !" },
  "parents.weekly_activity": { en: "Weekly Activity", fr: "Activité Hebdomadaire" },
  "parents.activity_desc": { en: "Sounds practiced over the last 7 days", fr: "Sons pratiqués ces 7 derniers jours" },
  "parents.unlock": { en: "Unlock the Full Experience", fr: "Débloquez l'Expérience Complète" },
  "parents.upgrade_desc": { 
    en: "Get access to the full 30-card Evaluation Deck, Two-Letter Blends, and detailed progress reports for your little learner.", 
    fr: "Accédez au jeu complet d'évaluation de 30 cartes, aux mélanges de deux lettres et aux rapports de progression détaillés pour votre petit apprenant." 
  },
  "parents.upgrade_btn": { en: "Upgrade to Pro", fr: "Passer à la version Pro" },
};

// Simple context
interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("phonic_lang") : null;
    return (saved === "fr" ? "fr" : "en");
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("phonic_lang", lang);
  };

  const t = (key: string) => {
    const entry = translations[key];
    if (!entry) return key; // Fallback to key if not found
    return entry[language] || entry["en"];
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
