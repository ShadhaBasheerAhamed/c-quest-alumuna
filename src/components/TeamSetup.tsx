import { useState } from "react";
import { useStore } from "@/lib/store";
import { NeonButton, GlassCard } from "./ui-bits";

export function TeamSetup() {
  const { state, setMode, setSoloName, updateTeam, setScreen, resetScores, setActiveTeam } = useStore();
  const [pick, setPick] = useState<"solo" | "team" | null>(state.mode);
  const [name, setName] = useState(state.soloName);

  const start = () => {
    if (pick === "solo") {
      setMode("solo");
      setSoloName(name || "Player 1");
    } else if (pick === "team") {
      setMode("team");
      if (state.teams.length > 0) {
        setActiveTeam(state.teams[0].id);
      }
    }
    resetScores();
    setScreen("dashboard");
  };

  return (
    <div className="min-h-screen px-6 py-12 max-w-5xl mx-auto">
      <button onClick={() => setScreen("home")} className="text-muted-foreground hover:text-foreground mb-6">← Home</button>
      <h1 className="text-4xl md:text-6xl font-black mb-4">Choose Your <span className="gradient-hero">Battle Mode</span></h1>
      <p className="text-lg text-muted-foreground mb-10">Pick solo for practice or team mode for classroom warfare.</p>

      <div className="grid md:grid-cols-2 gap-6 mb-10">
        <GlassCard
          onClick={() => setPick("solo")}
          className={`cursor-pointer transition-all ${pick === "solo" ? "ring-2 ring-neon-cyan neon-glow-cyan" : "hover:bg-white/5"}`}
        >
          <div className="text-5xl mb-3">🎮</div>
          <h2 className="text-2xl font-bold mb-2">SOLO MODE</h2>
          <p className="text-muted-foreground">Play alone. Track your own XP.</p>
        </GlassCard>
        <GlassCard
          onClick={() => setPick("team")}
          className={`cursor-pointer transition-all ${pick === "team" ? "ring-2 ring-neon-pink neon-glow-pink" : "hover:bg-white/5"}`}
        >
          <div className="text-5xl mb-3">🏫</div>
          <h2 className="text-2xl font-bold mb-2">CLASSROOM TEAM MODE</h2>
          <p className="text-muted-foreground">Up to 4 teams battle it out.</p>
        </GlassCard>
      </div>

      {pick === "solo" && (
        <GlassCard className="mb-8">
          <label className="block text-sm font-bold mb-2 text-muted-foreground">YOUR NAME</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ada Lovelace"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xl font-bold outline-none focus:ring-2 focus:ring-neon-cyan"
          />
        </GlassCard>
      )}

      {pick === "team" && (
        <GlassCard className="mb-8">
          <div className="text-sm font-bold text-muted-foreground mb-4">CUSTOMIZE TEAM NAMES</div>
          <div className="grid md:grid-cols-2 gap-4">
            {state.teams.map((t) => (
              <div key={t.id} className="flex items-center gap-3">
                <span className="text-3xl">{t.emoji}</span>
                <input
                  value={t.name}
                  onChange={(e) => updateTeam(t.id, { name: e.target.value })}
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-bold outline-none focus:ring-2 focus:ring-neon-cyan"
                />
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      <div className="flex justify-end">
        <NeonButton size="lg" variant="green" disabled={!pick} onClick={start}>
          LAUNCH →
        </NeonButton>
      </div>
    </div>
  );
}
