import { useEffect, useState } from "react";
import { outputOracleQuestions } from "@/lib/gameData";
import { useStore } from "@/lib/store";
import { BackButton, CodeBlock, Confetti, DifficultyBadge, GlassCard, NeonButton, Scoreboard } from "../ui-bits";

const wrongMsgs = [
  "Compiler says: Nice try 😂",
  "Segmentation fault in your confidence 💀",
  "Almost! Debug your brain 🧠",
  "core dumped… into the trash 🗑️",
  "Undefined behavior detected in your answer 🤯",
];

export function OutputOracle() {
  const { setScreen, addPoints } = useStore();
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const q = outputOracleQuestions[idx];

  const reveal = () => {
    if (selected === null || revealed) return;
    setRevealed(true);
    if (selected === q.answer) {
      addPoints(100);
      setConfetti(true);
      setTimeout(() => setConfetti(false), 3000);
    }
  };

  const next = () => {
    setSelected(null);
    setRevealed(false);
    setIdx((i) => (i + 1) % outputOracleQuestions.length);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space") { e.preventDefault(); reveal(); }
      if (e.key.toLowerCase() === "n") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const wrongMsg = wrongMsgs[idx % wrongMsgs.length];

  return (
    <div className="min-h-screen">
      <Scoreboard />
      <Confetti show={confetti} />
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-6">
          <BackButton onClick={() => setScreen("dashboard")} />
          <div className="text-sm font-bold text-muted-foreground">Q {idx + 1} / {outputOracleQuestions.length}</div>
        </div>

        <div className="text-center mb-6">
          <div className="text-sm font-mono text-neon-cyan tracking-widest mb-1">// OUTPUT_ORACLE 🔮</div>
          <h1 className="text-3xl md:text-5xl font-black mb-2">Can You Predict the Output?</h1>
          <DifficultyBadge d={q.difficulty} />
        </div>

        <GlassCard className="mb-8">
          <CodeBlock code={q.code} />
        </GlassCard>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {q.options.map((opt, i) => {
            const isSel = selected === i;
            const isCorrect = revealed && i === q.answer;
            const isWrongSel = revealed && isSel && i !== q.answer;
            return (
              <button
                key={i}
                onClick={() => !revealed && setSelected(i)}
                disabled={revealed && !isCorrect && !isWrongSel}
                className={`glass rounded-2xl p-6 text-left transition-all text-xl md:text-2xl font-bold font-mono
                  ${isSel && !revealed ? "ring-2 ring-neon-cyan neon-glow-cyan" : ""}
                  ${isCorrect ? "!bg-neon-green/30 ring-2 ring-neon-green animate-pop-in" : ""}
                  ${isWrongSel ? "!bg-destructive/30 ring-2 ring-destructive animate-shake" : ""}
                  ${!revealed ? "hover:bg-white/10 hover:scale-[1.02]" : ""}
                `}
              >
                <span className="text-muted-foreground mr-3">{String.fromCharCode(65 + i)}.</span> {opt}
              </button>
            );
          })}
        </div>

        {selected !== null && !revealed && (
          <div className="text-center text-2xl font-bold text-neon-yellow animate-pulse mb-6">LOCKED IN 🔒</div>
        )}

        {revealed && (
          <GlassCard className="mb-6 animate-pop-in">
            {selected === q.answer ? (
              <div>
                <div className="text-2xl font-bold text-neon-green mb-2">✅ CORRECT! +100 XP</div>
                <p className="text-lg">{q.explanation}</p>
              </div>
            ) : (
              <div>
                <div className="text-2xl font-bold text-neon-pink mb-2">❌ {wrongMsg}</div>
                <p className="text-lg"><span className="font-bold">Correct:</span> {q.options[q.answer]}</p>
                <p className="text-muted-foreground mt-2">{q.explanation}</p>
              </div>
            )}
          </GlassCard>
        )}

        <div className="flex justify-center gap-4">
          {!revealed ? (
            <NeonButton size="lg" variant="cyan" onClick={reveal} disabled={selected === null}>REVEAL ANSWER (Space)</NeonButton>
          ) : (
            <NeonButton size="lg" variant="green" onClick={next}>NEXT QUESTION (N) →</NeonButton>
          )}
        </div>
      </div>
    </div>
  );
}
