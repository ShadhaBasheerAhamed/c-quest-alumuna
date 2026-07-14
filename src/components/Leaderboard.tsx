import { useStore } from "@/lib/store";
import { BackButton, Confetti, GlassCard, NeonButton, Scoreboard } from "./ui-bits";
import { useState } from "react";

export function Leaderboard() {
  const { state, setScreen, resetScores } = useStore();
  const [celebrate, setCelebrate] = useState(false);
  const sorted = [...state.teams].sort((a, b) => b.score - a.score);
  const medals = ["🥇", "🥈", "🥉", "4️⃣"];
  const champ = sorted[0];

  return (
    <div className="min-h-screen">
      <Scoreboard />
      <Confetti show={celebrate} />
      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="flex justify-between items-center mb-6">
          <BackButton onClick={() => setScreen("dashboard")} />
          <div className="flex gap-2">
            <NeonButton size="sm" variant="ghost" onClick={() => { if (confirm("Reset scores?")) resetScores(); }}>Reset Scores</NeonButton>
            <NeonButton size="sm" variant="pink" onClick={() => { setCelebrate(true); setTimeout(() => setCelebrate(false), 4000); }}>🎉 Celebrate Champions</NeonButton>
          </div>
        </div>

        <div className="text-center mb-8">
          <div className="text-sm font-mono text-neon-yellow tracking-widest mb-1">// LIVE_LEADERBOARD 🏆</div>
          <h1 className="text-4xl md:text-6xl font-black gradient-hero">Today's C Quest Champions</h1>
        </div>

        {champ && champ.score > 0 && (
          <GlassCard className="mb-8 text-center animate-glow-pulse !bg-neon-yellow/10">
            <div className="text-sm text-muted-foreground">CURRENT CHAMPION</div>
            <div className="text-6xl md:text-8xl mt-2">{champ.emoji}</div>
            <div className="text-3xl md:text-5xl font-black mt-2">{champ.name}</div>
            <div className="text-2xl font-mono text-neon-cyan mt-2">{champ.score} XP</div>
          </GlassCard>
        )}

        <div className="space-y-3">
          {sorted.map((t, i) => (
            <GlassCard
              key={t.id}
              className="flex items-center gap-4 !py-4 transition-all"
              style={{ transform: `translateX(${i === 0 ? "0" : "0"})` }}
            >
              <div className="text-4xl md:text-5xl w-12 text-center">{medals[i]}</div>
              <div className="text-4xl md:text-5xl">{t.emoji}</div>
              <div className="flex-1">
                <div className="text-xl md:text-2xl font-black">{t.name}</div>
              </div>
              <div className="text-3xl md:text-4xl font-black font-mono text-neon-cyan">{t.score}<span className="text-sm text-muted-foreground ml-1">XP</span></div>
            </GlassCard>
          ))}
        </div>

        {state.mode !== "team" && (
          <p className="mt-8 text-center text-muted-foreground">Switch to team mode from setup to unlock full leaderboard battles.</p>
        )}
      </div>
    </div>
  );
}
