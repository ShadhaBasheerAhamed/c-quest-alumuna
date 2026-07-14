import { useState } from "react";
import { useStore } from "@/lib/store";
import { BackButton, GlassCard, NeonButton, Scoreboard } from "../ui-bits";

export function HumanVsComputer() {
  const { setScreen } = useStore();
  const [lo, setLo] = useState(1);
  const [hi, setHi] = useState(100);
  const [guesses, setGuesses] = useState(1);
  const [done, setDone] = useState(false);

  const guess = Math.floor((lo + hi) / 2);

  const higher = () => { setLo(guess + 1); setGuesses((g) => g + 1); };
  const lower = () => { setHi(guess - 1); setGuesses((g) => g + 1); };
  const correct = () => setDone(true);
  const reset = () => { setLo(1); setHi(100); setGuesses(1); setDone(false); };

  const rangePct = ((guess - 1) / 99) * 100;

  return (
    <div className="min-h-screen">
      <Scoreboard />
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-6">
          <BackButton onClick={() => setScreen("dashboard")} />
        </div>

        <div className="text-center mb-8">
          <div className="text-sm font-mono text-neon-purple tracking-widest mb-1">// HUMAN_VS_COMPUTER 🤖</div>
          <h1 className="text-3xl md:text-5xl font-black">Think of a number 1-100</h1>
          <p className="text-muted-foreground mt-2">The computer will guess using binary search.</p>
        </div>

        {!done ? (
          <>
            <GlassCard className="mb-6 text-center">
              <div className="text-lg text-muted-foreground mb-2">Guess #{guesses}</div>
              <div className="text-6xl md:text-8xl font-black gradient-hero mb-4">Is your number {guess}?</div>
              <div className="relative h-4 rounded-full bg-white/5 overflow-hidden mb-2">
                <div className="absolute inset-y-0 bg-neon-cyan/30" style={{ left: `${((lo-1)/99)*100}%`, right: `${100-((hi-1)/99)*100 - ((100-hi)/99)*0}%`, width: `${((hi-lo)/99)*100}%` }} />
                <div className="absolute top-0 h-full w-1 bg-neon-pink" style={{ left: `${rangePct}%` }} />
              </div>
              <div className="flex justify-between text-sm font-mono text-muted-foreground">
                <span>1</span><span>{lo} - {hi}</span><span>100</span>
              </div>
            </GlassCard>

            <div className="grid md:grid-cols-3 gap-4">
              <NeonButton size="lg" variant="pink" onClick={lower} disabled={lo >= hi}>📉 TOO HIGH</NeonButton>
              <NeonButton size="lg" variant="green" onClick={correct}>🎯 CORRECT</NeonButton>
              <NeonButton size="lg" variant="cyan" onClick={higher} disabled={lo >= hi}>📈 TOO LOW</NeonButton>
            </div>
          </>
        ) : (
          <GlassCard className="text-center animate-pop-in">
            <div className="text-6xl mb-4">🤖🎯</div>
            <h2 className="text-3xl md:text-5xl font-black gradient-hero mb-4">
              I found it in {guesses} guess{guesses > 1 ? "es" : ""}!
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Binary search halves the range each time. That's why 7 guesses can find a number in 1-100.
            </p>
            <div className="glass rounded-2xl p-6 text-left mb-6">
              <div className="font-bold text-xl mb-3">📚 What you just learned</div>
              <ul className="space-y-1 text-lg">
                <li>• <span className="text-neon-cyan font-mono">Binary Search</span> — halve the range</li>
                <li>• <span className="text-neon-cyan font-mono">Conditions</span> — compare and branch</li>
                <li>• <span className="text-neon-cyan font-mono">Loops</span> — repeat until found</li>
                <li>• <span className="text-neon-cyan font-mono">Variables</span> — track lo, hi, mid</li>
                <li>• <span className="text-neon-cyan font-mono">Algorithms</span> — smart problem solving</li>
              </ul>
              <p className="text-sm text-muted-foreground mt-4 italic">
                "Good programmers don't just write code. They find smarter ways to solve problems."
              </p>
            </div>
            <NeonButton size="lg" variant="cyan" onClick={reset}>PLAY AGAIN</NeonButton>
          </GlassCard>
        )}
      </div>
    </div>
  );
}
