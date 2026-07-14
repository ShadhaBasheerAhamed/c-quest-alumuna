import { useState } from "react";
import { fillCodeQuestions } from "@/lib/gameData";
import { useStore } from "@/lib/store";
import { BackButton, Confetti, DifficultyBadge, GlassCard, NeonButton, Scoreboard } from "../ui-bits";

export function FillCode() {
  const { setScreen, addPoints } = useStore();
  const [idx, setIdx] = useState(0);
  const [sel, setSel] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const q = fillCodeQuestions[idx];

  const parts = q.code.split(q.blank);

  const reveal = () => {
    if (sel === null) return;
    setRevealed(true);
    if (sel === q.answer) { addPoints(80); setConfetti(true); setTimeout(() => setConfetti(false), 2500); }
  };
  const next = () => { setIdx((i) => (i + 1) % fillCodeQuestions.length); setSel(null); setRevealed(false); };

  return (
    <div className="min-h-screen">
      <Scoreboard />
      <Confetti show={confetti} />
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-6">
          <BackButton onClick={() => setScreen("dashboard")} />
          <div className="text-sm font-bold text-muted-foreground">{idx + 1}/{fillCodeQuestions.length}</div>
        </div>

        <div className="text-center mb-6">
          <div className="text-sm font-mono text-neon-green tracking-widest mb-1">// FILL_THE_CODE 🧩</div>
          <h1 className="text-3xl md:text-5xl font-black mb-2">Complete the Missing Code</h1>
          <DifficultyBadge d={q.difficulty} />
        </div>

        <GlassCard className="mb-6">
          <div className="code-block">
            {parts.map((p, i) => (
              <span key={i} className="whitespace-pre">
                {p}
                {i < parts.length - 1 && (
                  <span className={`inline-block px-3 py-1 mx-1 rounded-lg font-black
                    ${revealed && sel === q.answer ? "bg-neon-green/30 text-neon-green" : ""}
                    ${revealed && sel !== q.answer ? "bg-destructive/30 text-destructive" : ""}
                    ${!revealed ? "bg-neon-cyan/20 text-neon-cyan animate-pulse" : ""}
                  `}>
                    {sel !== null ? q.options[sel] : "___"}
                  </span>
                )}
              </span>
            ))}
          </div>
        </GlassCard>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {q.options.map((opt, i) => {
            const isSel = sel === i;
            const isCorrect = revealed && i === q.answer;
            const isWrong = revealed && isSel && i !== q.answer;
            return (
              <button
                key={i}
                onClick={() => !revealed && setSel(i)}
                className={`glass rounded-2xl p-6 text-2xl font-mono font-bold transition-all
                  ${isSel && !revealed ? "ring-2 ring-neon-cyan" : ""}
                  ${isCorrect ? "!bg-neon-green/30 ring-2 ring-neon-green animate-pop-in" : ""}
                  ${isWrong ? "!bg-destructive/30 ring-2 ring-destructive animate-shake" : ""}
                  ${!revealed ? "hover:scale-105" : ""}
                `}
              >{opt}</button>
            );
          })}
        </div>

        {revealed && (
          <GlassCard className="mb-6 animate-pop-in">
            {sel === q.answer ? (
              <>
                <div className="text-2xl font-bold text-neon-green mb-2">✅ +80 XP</div>
                <div className="font-mono text-lg mb-2">Output: <span className="text-neon-cyan">{q.visualResult}</span></div>
              </>
            ) : (
              <div className="text-2xl font-bold text-neon-pink mb-2">❌ Correct: <span className="font-mono">{q.options[q.answer]}</span></div>
            )}
            <p className="text-muted-foreground">{q.explanation}</p>
          </GlassCard>
        )}

        <div className="flex justify-center gap-4">
          {!revealed ? (
            <NeonButton size="lg" variant="green" onClick={reveal} disabled={sel === null}>REVEAL</NeonButton>
          ) : (
            <NeonButton size="lg" variant="cyan" onClick={next}>NEXT →</NeonButton>
          )}
        </div>
      </div>
    </div>
  );
}
