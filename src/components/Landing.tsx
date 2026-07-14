import { useStore } from "@/lib/store";
import { NeonButton } from "./ui-bits";

const symbols = ["{ }", ";", "++", "&&", "printf()", "010101", "int", "*p", "->", "%d", "==", "||"];

export function Landing() {
  const { setScreen } = useStore();
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Floating symbols */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {symbols.map((s, i) => (
          <div
            key={i}
            className="absolute font-mono text-2xl md:text-4xl animate-float-code text-neon-cyan/20"
            style={{
              left: `${(i * 37) % 95}%`,
              top: `${(i * 53) % 90}%`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${6 + (i % 5)}s`,
            }}
          >
            {s}
          </div>
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-16 text-center">
        <div className="mb-3 text-sm md:text-base font-mono text-neon-cyan/80 tracking-widest">// LIVE_CLASSROOM.SESSION</div>
        <h1 className="text-6xl md:text-9xl font-black gradient-hero tracking-tight leading-none">
          C QUEST 🚀
        </h1>
        <p className="mt-6 text-2xl md:text-4xl font-bold text-foreground">
          Think. <span className="text-neon-cyan text-glow-cyan">Code.</span> Debug. <span className="text-neon-pink text-glow-pink">Win.</span>
        </p>
        <p className="mt-6 max-w-2xl text-lg md:text-xl text-muted-foreground">
          C programming doesn't have to be boring. Ready to challenge your brain?
        </p>

        <div className="mt-12">
          <NeonButton size="xl" variant="cyan" onClick={() => setScreen("setup")} className="animate-glow-pulse">
            START THE QUEST →
          </NeonButton>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl w-full">
          {[
            { icon: "🎯", label: "6 Game Modes" },
            { icon: "🏆", label: "Live Scoreboard" },
            { icon: "🔥", label: "Coding Challenges" },
            { icon: "🧠", label: "Logic Games" },
          ].map((f) => (
            <div key={f.label} className="glass rounded-2xl p-4 md:p-6">
              <div className="text-3xl md:text-5xl mb-2">{f.icon}</div>
              <div className="font-bold text-sm md:text-lg">{f.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-xs md:text-sm text-muted-foreground font-mono">
          Alumna-led college session · projector-ready · 100% interactive
        </div>
      </div>
    </div>
  );
}
