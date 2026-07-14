import { useState } from "react";
import { finalBossChallenge } from "@/lib/gameData";
import { useStore } from "@/lib/store";
import { BackButton, CodeBlock, Confetti, GlassCard, NeonButton, Scoreboard } from "../ui-bits";

export function FinalBoss() {
  const { setScreen, addPoints } = useStore();
  const [step, setStep] = useState(0);
  const [lives, setLives] = useState(3);
  const [sel, setSel] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [status, setStatus] = useState<"playing" | "win" | "lose">("playing");
  const [confetti, setConfetti] = useState(false);

  const q = finalBossChallenge[step];

  const submit = () => {
    if (sel === null) return;
    setRevealed(true);
    if (sel !== q.answer) {
      const remaining = lives - 1;
      setLives(remaining);
      if (remaining <= 0) setStatus("lose");
    } else {
      addPoints(200);
    }
  };
  const next = () => {
    setRevealed(false); setSel(null);
    if (step + 1 >= finalBossChallenge.length) {
      setStatus("win");
      setConfetti(true);
      setTimeout(() => setConfetti(false), 4000);
    } else setStep((s) => s + 1);
  };
  const reset = () => { setStep(0); setLives(3); setSel(null); setRevealed(false); setStatus("playing"); };

  return (
    <div className="min-h-screen">
      <Scoreboard />
      <Confetti show={confetti || status === "win"} />
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-6">
          <BackButton onClick={() => setScreen("dashboard")} />
          <div className="text-2xl">{Array.from({ length: 3 }).map((_, i) => (i < lives ? "❤️" : "🖤")).join(" ")}</div>
        </div>

        <div className="text-center mb-6">
          <div className="text-sm font-mono text-neon-pink tracking-widest mb-1">// FINAL_BOSS 👾</div>
          <h1 className="text-3xl md:text-5xl font-black gradient-hero">Can You Think Like a Programmer?</h1>
        </div>

        {status === "playing" && (
          <>
            <GlassCard className="mb-6">
              <div className="text-sm font-mono text-neon-cyan mb-2">STAGE {step + 1} / {finalBossChallenge.length} · {q.type.toUpperCase()}</div>
              <div className="text-xl md:text-2xl font-bold mb-4">{q.prompt}</div>
              {q.code && <CodeBlock code={q.code} />}
            </GlassCard>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
              {q.options.map((opt, i) => {
                const isSel = sel === i;
                const isCorrect = revealed && i === q.answer;
                const isWrong = revealed && isSel && i !== q.answer;
                return (
                  <button
                    key={i}
                    disabled={revealed}
                    onClick={() => setSel(i)}
                    className={`glass rounded-2xl p-5 text-left text-lg font-bold font-mono transition-all
                      ${isSel && !revealed ? "ring-2 ring-neon-pink" : ""}
                      ${isCorrect ? "!bg-neon-green/30 ring-2 ring-neon-green animate-pop-in" : ""}
                      ${isWrong ? "!bg-destructive/30 ring-2 ring-destructive animate-shake" : ""}
                      ${!revealed ? "hover:bg-white/10" : ""}
                    `}
                  >
                    {String.fromCharCode(65 + i)}. {opt}
                  </button>
                );
              })}
            </div>

            {revealed && (
              <GlassCard className="mb-6 animate-pop-in">
                <div className={`text-xl font-bold mb-2 ${sel === q.answer ? "text-neon-green" : "text-neon-pink"}`}>
                  {sel === q.answer ? "✅ Correct! +200 XP" : "❌ Wrong · -1 life"}
                </div>
                <p className="text-muted-foreground">{q.explanation}</p>
              </GlassCard>
            )}

            <div className="flex justify-center">
              {!revealed ? (
                <NeonButton size="lg" variant="pink" onClick={submit} disabled={sel === null}>SUBMIT</NeonButton>
              ) : (
                <NeonButton size="lg" variant="green" onClick={next}>{step + 1 >= finalBossChallenge.length ? "FINISH" : "NEXT STAGE →"}</NeonButton>
              )}
            </div>
          </>
        )}

        {status === "win" && (
          <GlassCard className="text-center animate-pop-in">
            <div className="text-7xl mb-4">🏆</div>
            <h2 className="text-4xl md:text-6xl font-black gradient-hero mb-4">YOU DEFEATED THE C BOSS!</h2>
            <p className="text-xl md:text-2xl text-muted-foreground mb-6">
              You didn't just learn C today. You learned how to think like a programmer.
            </p>
            <div className="flex justify-center gap-4">
              <NeonButton size="lg" variant="cyan" onClick={reset}>PLAY AGAIN</NeonButton>
              <NeonButton size="lg" variant="ghost" onClick={() => setScreen("leaderboard")}>VIEW LEADERBOARD</NeonButton>
            </div>
          </GlassCard>
        )}

        {status === "lose" && (
          <GlassCard className="text-center animate-pop-in">
            <div className="text-7xl mb-4">💀</div>
            <h2 className="text-4xl md:text-5xl font-black text-neon-pink mb-4">GAME OVER</h2>
            <p className="text-muted-foreground mb-6">The C Boss wins this round. Even legends lose sometimes.</p>
            <NeonButton size="lg" variant="pink" onClick={reset}>TRY AGAIN</NeonButton>
          </GlassCard>
        )}
      </div>
    </div>
  );
}
