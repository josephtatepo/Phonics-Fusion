import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Home, GraduationCap, Settings, User, Languages } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { t, language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "fr" : "en");
  };

  const navItems = [
    { href: "/", icon: Home, label: t("nav.play") },
    { href: "/evaluation", icon: GraduationCap, label: t("nav.quiz") },
    { href: "/parents", icon: User, label: t("nav.parents") },
  ];

  return (
    <div className="min-h-screen bg-background font-nunito flex flex-col">
      {/* Mobile-first Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border/50 px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-fredoka font-bold text-xl shadow-inner ring-2 ring-white">
            PF
          </div>
          <h1 className="text-xl font-fredoka font-bold text-primary tracking-tight">
            Phonic<span className="text-secondary-foreground">Fusion</span>
          </h1>
        </div>
        
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm"
            className="hidden sm:flex rounded-full border-primary/20 text-primary font-bold hover:bg-primary/5 hover:text-primary gap-2"
          >
            <span className="text-xs uppercase tracking-wider">Level Up</span>
            SonicPhonics 🚀
          </Button>

          <Button 
            variant="ghost" 
            size="sm" 
            onClick={toggleLanguage}
            className="rounded-full bg-secondary/20 hover:bg-secondary/40 text-secondary-foreground font-bold px-3 py-1 flex gap-2"
          >
            <Languages className="w-4 h-4" />
            {language === "en" ? "EN" : "FR"}
          </Button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 container mx-auto px-4 py-6 pb-32 max-w-4xl">
        {children}
      </main>

      {/* Floating Bottom Nav for Mobile */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-xl border border-white/20 shadow-2xl rounded-full px-6 py-3 flex gap-8 z-50 ring-1 ring-black/5">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <a className={cn(
                "flex flex-col items-center gap-1 transition-all duration-300",
                isActive ? "text-primary scale-110 -translate-y-1" : "text-muted-foreground hover:text-foreground"
              )}>
                <div className={cn(
                  "p-2 rounded-full transition-colors",
                  isActive ? "bg-primary/10" : "bg-transparent"
                )}>
                  <item.icon className={cn("w-6 h-6", isActive && "fill-current")} strokeWidth={isActive ? 2.5 : 2} />
                </div>
                <span className="text-[10px] font-bold tracking-wide hidden sm:block">
                  {item.label}
                </span>
              </a>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
