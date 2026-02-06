import { Layout } from "@/components/layout";
import { MOCK_USER_STATS } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";
import { ArrowUpRight, Brain, Sparkles, Target, Volume2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export default function Parents() {
  const { t } = useLanguage();

  return (
    <Layout>
      <div className="space-y-8">
        <header className="space-y-2">
          <h2 className="text-3xl font-fredoka font-bold">{t("parents.title")}</h2>
          <p className="text-muted-foreground">{t("parents.subtitle")}</p>
        </header>

        {/* Audio Engine Status */}
        <div className="bg-white/50 border border-border/50 rounded-xl p-4 flex items-center gap-3 text-sm text-muted-foreground">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <Volume2 className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-foreground">Voice Synthesis Active: </span>
            Using browser's native Text-to-Speech engine (targeting South African English & French).
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-orange-50/50 border-orange-100 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg text-orange-700">
                <Sparkles className="w-5 h-5" />
                {t("parents.total_mastered")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-fredoka font-bold text-orange-900">
                {MOCK_USER_STATS.masteredCards.length}
              </div>
              <p className="text-sm text-orange-600/80 mt-1">{t("parents.mastered_week")}</p>
            </CardContent>
          </Card>

          <Card className="bg-blue-50/50 border-blue-100 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg text-blue-700">
                <Target className="w-5 h-5" />
                {t("parents.focus_areas")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 mt-1">
                {MOCK_USER_STATS.needsPractice.map(card => (
                  <span key={card} className="w-8 h-8 rounded-lg bg-blue-200 text-blue-800 flex items-center justify-center font-bold uppercase">
                    {card}
                  </span>
                ))}
              </div>
              <p className="text-sm text-blue-600/80 mt-3">{t("parents.recommended")}</p>
            </CardContent>
          </Card>

          <Card className="bg-green-50/50 border-green-100 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg text-green-700">
                <Brain className="w-5 h-5" />
                {t("parents.daily_streak")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-fredoka font-bold text-green-900">
                3 <span className="text-lg font-normal text-green-700">{t("parents.days")}</span>
              </div>
              <p className="text-sm text-green-600/80 mt-1">{t("parents.keep_it_up")}</p>
            </CardContent>
          </Card>
        </div>

        {/* Activity Chart */}
        <Card className="shadow-sm border-border/60">
          <CardHeader>
            <CardTitle>{t("parents.weekly_activity")}</CardTitle>
            <CardDescription>{t("parents.activity_desc")}</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_USER_STATS.dailyProgress}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#666', fontSize: 12 }} 
                  dy={10}
                />
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                />
                <Bar 
                  dataKey="count" 
                  fill="hsl(var(--primary))" 
                  radius={[8, 8, 8, 8]}
                  barSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Upgrade / Pro Section */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-600 to-indigo-600 p-8 text-white shadow-xl">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <h3 className="text-2xl font-fredoka font-bold mb-2">{t("parents.unlock")}</h3>
            <p className="text-indigo-100 mb-6 max-w-md">
              {t("parents.upgrade_desc")}
            </p>
            <button className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors shadow-lg active:scale-95 flex items-center gap-2">
              {t("parents.upgrade_btn")} <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
