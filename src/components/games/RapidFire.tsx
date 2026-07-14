import { useEffect, useState } from "react";
import { rapidFireQuestions } from "@/lib/gameData";
import { useStore } from "@/lib/store";
import { BackButton, Confetti, GlassCard, NeonButton, Scoreboard } from "../ui-bits";

export function RapidFire() {
  const { setScreen, addPoints } = useStore();
  const [phase, setPhase] = useState<"ready" | "play" | "done">("ready");
  const [time, setTime] = useState(60);
  const [idx, setIdx] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [order, setOrder] = useState<number[]>([]);
  const [confetti, setConfetti] = useState(false);
  const [feedback, setFeedback] = useState<null | "ok" | "no">(null);

  const start = () => {
    const shuffled = [...rapidFireQuestions.keys()].sort(() => Math.random() - 0.5);
    setOrder(shuffled);
    setPhase("play"); setTime(60); setIdx(0); setCorrect(0); setWrong(0); setXp(0); setStreak(0);
  };

  useEffect(() => {
    if (phase !== "play") return;
    if (time <= 0) { setPhase("done"); addPoints(xp); setConfetti(true); setTimeout(() => setConfetti(false), 3000); return; }
    const t = setTimeout(() => setTime((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [time, phase, xp, addPoints]);

  const q = order.length ? rapidFireQuestions[order[idx % order.length]] : null;

  const answer = (i: number) => {
    if (!q) return;
    if (i === q.answer) {
      let gain = 50;
      const newStreak = streak + 1;
      if (newStreak > 0 && newStreak % 3 === 0) gain += 100;
      setCorrect((c) => c + 1); setStreak(newStreak); setXp((x) => x + gain);
      setFeedback("ok");
    } else {
      setWrong((w) => w + 1); setStreak(0); setFeedback("no");
    }
    setTimeout(() => { setFeedback(null); setIdx((i) => i + 1); }, 250);
  };

  const total = correct + wrong;
  const accuracy = total ? Math.round((correct / total) * 100) : 0;

  return (
    <div className="min-h-screen">
      <Scoreboard />
      <Confetti show={confetti} />
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-6"><BackButton onClick={() => setScreen("dashboard")} /></div>

        <div className="text-center mb-6">
          <div className="text-sm font-mono text-neon-yellow tracking-widest mb-1">// RAPID_FIRE ⚡</div>
          <h1 className="text-3xl md:text-5xl font-black">60 seconds. Go go go.</h1>
        </div>

        {phase === "ready" && (
          <GlassCard className="text-center">
            <p className="text-lg mb-6">Answer as many C questions as possible in 60 seconds.<br />+50 XP correct · +100 XP every 3-in-a-row streak.</p>
            <NeonButton size="xl" variant="yellow" onClick={start}>START ⚡</NeonButton>
          </GlassCard>
        )}

        {phase === "play" && q && (
          <>
            <div className="grid grid-cols-4 gap-3 mb-6 text-center">
              <GlassCard><div className="text-xs text-muted-foreground">TIME</div><div className={`text-3xl font-black ${time <= 10 ? "text-destructive animate-pulse" : "text-neon-yellow"}`}>{time}s</div></GlassCard>
              <GlassCard><div className="text-xs text-muted-foreground">XP</div><div className="text-3xl font-black text-neon-cyan">{xp}</div></GlassCard>
              <GlassCard><div className="text-xs text-muted-foreground">CORRECT</div><div className="text-3xl font-black text-neon-green">{correct}</div></GlassCard>
              <GlassCard><div className="text-xs text-muted-foreground">🔥 STREAK</div><div className="text-3xl font-black text-neon-orange">{streak}</div></GlassCard>
            </div>

            <GlassCard className={`mb-4 transition-colors ${feedback === "ok" ? "!bg-neon-green/20" : ""} ${feedback === "no" ? "!bg-destructive/20 animate-shake" : ""}`}>
              <div className="text-2xl md:text-4xl font-bold text-center py-4">{q.q}</div>
            </GlassCard>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {q.options.map((opt, i) => (
                <button key={i} onClick={() => answer(i)}
                  className="glass rounded-xl p-4 md:p-5 text-lg md:text-xl font-bold font-mono hover:scale-[1.02] hover:bg-white/10 transition-all">
                  {String.fromCharCode(65 + i)}. {opt}
                </button>
              ))}
            </div>
          </>
        )}

        {phase === "done" && (
          <GlassCard className="text-center animate-pop-in">
            <div className="text-4xl md:text-6xl font-black gradient-hero mb-6">TIME'S UP! ⏰</div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div><div className="text-sm text-muted-foreground">CORRECT</div><div className="text-4xl font-black text-neon-green">{correct}</div></div>
              <div><div className="text-sm text-muted-foreground">WRONG</div><div className="text-4xl font-black text-neon-pink">{wrong}</div></div>
              <div><div className="text-sm text-muted-foreground">ACCURACY</div><div className="text-4xl font-black text-neon-yellow">{accuracy}%</div></div>
              <div><div className="text-sm text-muted-foreground">XP EARNED</div><div className="text-4xl font-black text-neon-cyan">{xp}</div></div>
            </div>
            <NeonButton size="lg" variant="yellow" onClick={start}>PLAY AGAIN ⚡</NeonButton>
          </GlassCard>
        )}
      </div>
    </div>
  );
}
