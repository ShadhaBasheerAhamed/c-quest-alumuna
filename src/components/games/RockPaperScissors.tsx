import { useState } from "react";
import { useStore } from "@/lib/store";
import { BackButton, GlassCard, NeonButton, Scoreboard } from "../ui-bits";

type Move = "ROCK" | "PAPER" | "SCISSORS";
const MOVES: { key: Move; emoji: string; label: string }[] = [
  { key: "ROCK", emoji: "🪨", label: "ROCK" },
  { key: "PAPER", emoji: "📄", label: "PAPER" },
  { key: "SCISSORS", emoji: "✂️", label: "SCISSORS" },
];

function judge(u: Move, c: Move): "win" | "lose" | "draw" {
  if (u === c) return "draw";
  if ((u === "ROCK" && c === "SCISSORS") || (u === "PAPER" && c === "ROCK") || (u === "SCISSORS" && c === "PAPER")) return "win";
  return "lose";
}

export function RockPaperScissors() {
  const { setScreen } = useStore();
  const [player, setPlayer] = useState(0);
  const [comp, setComp] = useState(0);
  const [userMove, setUserMove] = useState<Move | null>(null);
  const [compMove, setCompMove] = useState<Move | null>(null);
  const [result, setResult] = useState<"win" | "lose" | "draw" | null>(null);
  const [showLogic, setShowLogic] = useState(false);
  const [revealing, setRevealing] = useState(false);

  const play = (m: Move) => {
    setRevealing(true);
    setUserMove(m); setCompMove(null); setResult(null);
    let ticks = 0;
    const iv = setInterval(() => {
      setCompMove(MOVES[Math.floor(Math.random() * 3)].key);
      ticks++;
      if (ticks > 6) {
        clearInterval(iv);
        const final = MOVES[Math.floor(Math.random() * 3)].key;
        setCompMove(final);
        const r = judge(m, final);
        setResult(r);
        if (r === "win") setPlayer((p) => p + 1);
        else if (r === "lose") setComp((c) => c + 1);
        setRevealing(false);
      }
    }, 90);
  };

  const reset = () => { setPlayer(0); setComp(0); setUserMove(null); setCompMove(null); setResult(null); };
  const winner = player >= 5 ? "PLAYER" : comp >= 5 ? "COMPUTER" : null;

  return (
    <div className="min-h-screen">
      <Scoreboard />
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-6">
          <BackButton onClick={() => setScreen("dashboard")} />
          <NeonButton size="sm" variant="ghost" onClick={reset}>Reset Match</NeonButton>
        </div>

        <div className="text-center mb-6">
          <div className="text-sm font-mono text-neon-yellow tracking-widest mb-1">// RPS_C_LOGIC_BATTLE ✊</div>
          <h1 className="text-3xl md:text-5xl font-black">First to 5 wins</h1>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8 text-center">
          <GlassCard className={player > comp ? "ring-2 ring-neon-green" : ""}>
            <div className="text-muted-foreground text-sm">PLAYER</div>
            <div className="text-6xl font-black text-neon-green">{player}</div>
          </GlassCard>
          <GlassCard className={comp > player ? "ring-2 ring-neon-pink" : ""}>
            <div className="text-muted-foreground text-sm">COMPUTER</div>
            <div className="text-6xl font-black text-neon-pink">{comp}</div>
          </GlassCard>
        </div>

        {winner ? (
          <GlassCard className="text-center animate-pop-in mb-6">
            <div className="text-5xl md:text-7xl font-black gradient-hero mb-4">🏆 {winner} WINS!</div>
            <NeonButton size="lg" variant="cyan" onClick={reset}>PLAY AGAIN</NeonButton>
          </GlassCard>
        ) : (
          <>
            <GlassCard className="mb-6">
              <div className="grid grid-cols-2 gap-6 items-center">
                <div className="text-center">
                  <div className="text-muted-foreground text-sm mb-2">YOU</div>
                  <div className="text-8xl md:text-9xl">{userMove ? MOVES.find(m => m.key === userMove)!.emoji : "❓"}</div>
                </div>
                <div className="text-center">
                  <div className="text-muted-foreground text-sm mb-2">CPU</div>
                  <div className={`text-8xl md:text-9xl ${revealing ? "animate-pulse" : ""}`}>{compMove ? MOVES.find(m => m.key === compMove)!.emoji : "❓"}</div>
                </div>
              </div>
              {result && (
                <div className={`mt-6 text-center text-3xl md:text-5xl font-black animate-pop-in
                  ${result === "win" ? "text-neon-green" : result === "lose" ? "text-neon-pink" : "text-neon-yellow"}
                `}>
                  {result === "win" ? "YOU WIN! 🎉" : result === "lose" ? "CPU WINS 🤖" : "DRAW 🤝"}
                </div>
              )}
            </GlassCard>

            <div className="grid grid-cols-3 gap-4 mb-6">
              {MOVES.map((m) => (
                <button
                  key={m.key}
                  disabled={revealing}
                  onClick={() => play(m.key)}
                  className="glass rounded-2xl p-6 hover:scale-105 transition-transform disabled:opacity-50"
                >
                  <div className="text-6xl md:text-7xl mb-2">{m.emoji}</div>
                  <div className="font-black text-lg md:text-2xl">{m.label}</div>
                </button>
              ))}
            </div>
          </>
        )}

        <div className="text-center">
          <NeonButton size="md" variant="ghost" onClick={() => setShowLogic((s) => !s)}>
            {showLogic ? "HIDE" : "SHOW ME THE C LOGIC"} 💻
          </NeonButton>
        </div>

        {showLogic && (
          <GlassCard className="mt-6 animate-pop-in">
            <pre className="code-block text-sm md:text-base">{`if (
  (user == ROCK     && computer == SCISSORS) ||
  (user == PAPER    && computer == ROCK)     ||
  (user == SCISSORS && computer == PAPER)
) {
  printf("You Win!");
} else if (user == computer) {
  printf("Draw");
} else {
  printf("Computer Wins");
}`}</pre>
            <p className="mt-4 text-muted-foreground">
              <span className="text-neon-cyan font-bold">&&</span> = both must be true. <span className="text-neon-cyan font-bold">||</span> = either can be true.
              Three winning combinations, chained with OR.
            </p>
          </GlassCard>
        )}
      </div>
    </div>
  );
}
