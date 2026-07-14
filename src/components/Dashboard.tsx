import { useStore, type Screen } from "@/lib/store";
import { GlassCard, NeonButton, Scoreboard } from "./ui-bits";

const games: { screen: Screen; title: string; icon: string; desc: string; color: string }[] = [
  { screen: "output", title: "Output Oracle", icon: "🔮", desc: "Predict the output of C code", color: "cyan" },
  { screen: "bug", title: "Bug Hunter", icon: "🐛", desc: "The code is broken. Save it!", color: "pink" },
  { screen: "fill", title: "Fill the Code", icon: "🧩", desc: "Complete the missing pieces", color: "green" },
  { screen: "human", title: "Human vs Computer", icon: "🤖", desc: "Binary search guessing game", color: "purple" },
  { screen: "rps", title: "Rock Paper Scissors", icon: "✊", desc: "C logic battle", color: "yellow" },
  { screen: "attendance", title: "Attendance Survival", icon: "😂", desc: "Can I bunk tomorrow?", color: "orange" },
  { screen: "rapid", title: "Rapid Fire", icon: "⚡", desc: "60-second quiz storm", color: "yellow" },
  { screen: "boss", title: "Final Boss", icon: "👾", desc: "Think like a programmer", color: "pink" },
  { screen: "leaderboard", title: "Leaderboard", icon: "🏆", desc: "Live standings", color: "green" },
];

export function Dashboard() {
  const { state, setScreen, setActiveTeam, addPoints, fullReset } = useStore();

  return (
    <div className="min-h-screen">
      <Scoreboard />
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-sm font-mono text-neon-cyan tracking-widest">// GAME_DASHBOARD</div>
            <h1 className="text-4xl md:text-6xl font-black">Pick Your <span className="gradient-hero">Challenge</span></h1>
            <p className="text-muted-foreground mt-2">
              {state.mode === "solo" ? `Playing as ${state.soloName || "Player"}` : `${state.teams.length} teams ready`}
            </p>
          </div>
          <div className="flex gap-2">
            <NeonButton variant="ghost" size="sm" onClick={() => { if (confirm("Reset entire session?")) fullReset(); }}>Reset Session</NeonButton>
          </div>
        </div>

        {state.mode === "team" && (
          <GlassCard className="mb-8">
            <div className="flex flex-wrap items-center gap-4">
              <div className="text-sm font-bold text-muted-foreground">HOST CONTROLS:</div>
              <div className="text-xs text-muted-foreground">Active team (for point awards):</div>
              <div className="flex flex-wrap gap-2">
                {state.teams.map((t, i) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveTeam(t.id)}
                    className={`px-3 py-1 rounded-full text-sm font-bold transition-all ${state.activeTeamId === t.id ? "bg-neon-cyan text-background" : "bg-white/5 hover:bg-white/10"}`}
                  >
                    {i + 1}. {t.emoji} {t.name}
                  </button>
                ))}
              </div>
              {state.activeTeamId && (
                <div className="flex gap-2 ml-auto">
                  <button onClick={() => addPoints(-50)} className="px-3 py-1 rounded-lg bg-destructive/30 hover:bg-destructive/50 font-bold">-50</button>
                  <button onClick={() => addPoints(50)} className="px-3 py-1 rounded-lg bg-neon-green/30 hover:bg-neon-green/50 font-bold">+50</button>
                  <button onClick={() => addPoints(100)} className="px-3 py-1 rounded-lg bg-neon-green/40 hover:bg-neon-green/60 font-bold">+100</button>
                </div>
              )}
            </div>
            <div className="text-xs text-muted-foreground mt-3">
              Keyboard: <span className="font-mono">1-4</span> select team · <span className="font-mono">Space</span> reveal · <span className="font-mono">N</span> next question
            </div>
          </GlassCard>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((g) => (
            <button
              key={g.screen}
              onClick={() => setScreen(g.screen)}
              className="glass rounded-2xl p-6 text-left group hover:scale-105 transition-all hover:ring-2 hover:ring-neon-cyan"
            >
              <div className="text-5xl mb-3 group-hover:scale-110 transition-transform">{g.icon}</div>
              <h3 className="text-xl md:text-2xl font-bold mb-1">{g.title}</h3>
              <p className="text-sm text-muted-foreground">{g.desc}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
