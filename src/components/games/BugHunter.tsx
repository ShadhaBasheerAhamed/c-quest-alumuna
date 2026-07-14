import { useEffect, useState } from "react";
import { bugHunterQuestions } from "@/lib/gameData";
import { useStore } from "@/lib/store";
import { BackButton, CodeBlock, Confetti, DifficultyBadge, GlassCard, NeonButton, Scoreboard } from "../ui-bits";

export function BugHunter() {
  const { setScreen, addPoints } = useStore();
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(30);
  const [running, setRunning] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const q = bugHunterQuestions[idx];

  useEffect(() => {
    if (!running || revealed) return;
    if (timeLeft <= 0) { setRunning(false); return; }
    const t = setTimeout(() => setTimeLeft((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, running, revealed]);

  const toggleLine = (i: number) => {
    if (revealed) return;
    setSelected((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));
  };

  const reveal = () => {
    setRevealed(true);
    setRunning(false);
    const correctPicks = selected.filter((l) => q.bugLines.includes(l)).length;
    const wrongPicks = selected.filter((l) => !q.bugLines.includes(l)).length;
    const timeBonus = Math.max(0, timeLeft * 5);
    const pts = correctPicks * 80 - wrongPicks * 20 + timeBonus;
    if (pts > 0) { addPoints(pts); setConfetti(true); setTimeout(() => setConfetti(false), 3000); }
  };

  const next = () => {
    setIdx((i) => (i + 1) % bugHunterQuestions.length);
    setSelected([]); setRevealed(false); setTimeLeft(30); setRunning(true);
  };

  return (
    <div className="min-h-screen">
      <Scoreboard />
      <Confetti show={confetti} />
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-6">
          <BackButton onClick={() => setScreen("dashboard")} />
          <div className="flex items-center gap-4">
            <div className={`text-2xl font-mono font-black ${timeLeft <= 10 ? "text-destructive animate-pulse" : "text-neon-yellow"}`}>⏱ {timeLeft}s</div>
            <div className="text-sm font-bold text-muted-foreground">{idx + 1}/{bugHunterQuestions.length}</div>
          </div>
        </div>

        <div className="text-center mb-6">
          <div className="text-sm font-mono text-neon-pink tracking-widest mb-1">// BUG_HUNTER 🐛</div>
          <h1 className="text-3xl md:text-5xl font-black mb-2">The Code is Broken. Save It!</h1>
          <p className="text-muted-foreground">{q.title} · <DifficultyBadge d={q.difficulty} /></p>
          <p className="mt-2 text-lg">Click every buggy line ({q.bugs.length} bug{q.bugs.length > 1 ? "s" : ""}).</p>
        </div>

        <GlassCard className="mb-6">
          <CodeBlock
            code={q.code}
            highlightLines={revealed ? q.bugLines : selected}
            onLineClick={toggleLine}
          />
        </GlassCard>

        {revealed && (
          <GlassCard className="mb-6 animate-pop-in space-y-4">
            <div className="text-xl font-bold text-neon-green">🎯 Bugs revealed</div>
            {q.bugs.map((b, i) => (
              <div key={i} className="border-l-2 border-neon-pink pl-4">
                <div className="text-sm font-mono text-muted-foreground">Line {b.line + 1}</div>
                <div className="font-mono text-destructive mb-1">❌ {b.buggy}</div>
                <div className="font-mono text-neon-green mb-1">✅ {b.fix}</div>
                <div className="text-sm text-muted-foreground">{b.explanation}</div>
              </div>
            ))}
          </GlassCard>
        )}

        <div className="flex justify-center gap-4">
          {!revealed ? (
            <NeonButton size="lg" variant="pink" onClick={reveal}>REVEAL BUGS</NeonButton>
          ) : (
            <NeonButton size="lg" variant="green" onClick={next}>NEXT CODE →</NeonButton>
          )}
        </div>
      </div>
    </div>
  );
}
