import { useState } from "react";
import { Layout } from "@/components/layout";
import { SonicCard } from "@/components/SonicCard";
import { SONIC_CARDS } from "@/lib/data";
import { motion } from "framer-motion";
import { Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/lib/i18n";

export default function Dashboard() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<"all" | "vowel" | "consonant" | "blend" | "digraph" | "vowel_team" | "r_controlled">("all");
  const [search, setSearch] = useState("");

  const filteredCards = SONIC_CARDS.filter(card => {
    const matchesCategory = filter === "all" || card.category === filter;
    const matchesSearch = card.letter.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = [
    { id: "all", label: t("category.all") },
    { id: "vowel", label: t("category.vowel") },
    { id: "consonant", label: t("category.consonant") },
    { id: "blend", label: t("category.blend") },
    { id: "digraph", label: t("category.digraph") },
    { id: "vowel_team", label: t("category.vowel_team") },
    { id: "r_controlled", label: t("category.r_controlled") },
  ];

  const handlePlaySound = (sound: string) => {
    // In a real app, this would use the ElevenLabs generated audio URL
    console.log(`Playing sound: ${sound}`);
  };

  return (
    <Layout>
      {/* Welcome Section */}
      <section className="mb-8 text-center space-y-2">
        <h2 className="text-3xl font-fredoka font-bold text-foreground">
          {t("dashboard.welcome")}
        </h2>
        <p className="text-muted-foreground font-medium text-lg">
          {t("dashboard.subtitle")}
        </p>
      </section>

      {/* Filter Tabs */}
      <section className="mb-8">
        <div className="flex flex-wrap gap-2 justify-center mb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={`
                px-5 py-2.5 rounded-full font-bold text-sm transition-all duration-300 transform
                ${filter === cat.id 
                  ? "bg-foreground text-background scale-105 shadow-md" 
                  : "bg-white text-muted-foreground hover:bg-gray-50 border border-transparent hover:border-border"}
              `}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="pb-20">
        <motion.div 
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6"
        >
          {filteredCards.map((card) => (
            <motion.div
              layout
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <SonicCard 
                {...card} 
                onPlay={() => handlePlaySound(card.sound)}
              />
            </motion.div>
          ))}
        </motion.div>

        {filteredCards.length === 0 && (
          <div className="text-center py-20 opacity-50">
            <Filter className="w-12 h-12 mx-auto mb-3" />
            <p className="text-xl font-fredoka">{t("dashboard.no_sounds")}</p>
          </div>
        )}
      </section>
    </Layout>
  );
}
