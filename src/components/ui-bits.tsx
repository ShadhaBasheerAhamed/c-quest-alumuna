import { useEffect, useState, type ReactNode, type ButtonHTMLAttributes } from "react";
import { useStore } from "@/lib/store";
import { Pencil } from "lucide-react";

export function Confetti({ show }: { show: boolean }) {
  const [pieces, setPieces] = useState<{ id: number; left: number; delay: number; color: string; rot: number }[]>([]);
  useEffect(() => {
    if (!show) return;
    const colors = ["var(--neon-cyan)", "var(--neon-pink)", "var(--neon-green)", "var(--neon-yellow)", "var(--neon-purple)", "var(--neon-orange)"];
    setPieces(
      Array.from({ length: 80 }, (_, i) => ({
        id: i + Math.random(),
        left: Math.random() * 100,
        delay: Math.random() * 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * 360,
      })),
    );
    const t = setTimeout(() => setPieces([]), 3500);
    return () => clearTimeout(t);
  }, [show]);
  if (!pieces.length) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="absolute animate-confetti"
          style={{
            left: `${p.left}%`,
            top: "-20px",
            width: "12px",
            height: "16px",
            background: p.color,
            animationDelay: `${p.delay}s`,
            transform: `rotate(${p.rot}deg)`,
            borderRadius: "2px",
          }}
        />
      ))}
    </div>
  );
}

export function GlassCard({ children, className = "", ...rest }: { children: ReactNode; className?: string } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`glass rounded-2xl p-6 ${className}`} {...rest}>
      {children}
    </div>
  );
}

interface NeonBtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "cyan" | "pink" | "green" | "yellow" | "purple" | "orange" | "ghost";
  size?: "sm" | "md" | "lg" | "xl";
}

export function NeonButton({ variant = "cyan", size = "md", className = "", children, ...rest }: NeonBtnProps) {
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
    xl: "px-10 py-5 text-2xl md:text-3xl",
  };
  const variants: Record<string, string> = {
    cyan: "bg-neon-cyan/90 text-background hover:bg-neon-cyan neon-glow-cyan",
    pink: "bg-neon-pink/90 text-background hover:bg-neon-pink neon-glow-pink",
    green: "bg-neon-green/90 text-background hover:bg-neon-green neon-glow-green",
    yellow: "bg-neon-yellow/90 text-background hover:bg-neon-yellow",
    purple: "bg-neon-purple/90 text-background hover:bg-neon-purple",
    orange: "bg-neon-orange/90 text-background hover:bg-neon-orange",
    ghost: "bg-white/5 text-foreground hover:bg-white/10 border border-white/10",
  };
  return (
    <button
      className={`${sizes[size]} ${variants[variant]} font-bold rounded-2xl transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function CodeBlock({ code, highlightLines = [], onLineClick }: { code: string; highlightLines?: number[]; onLineClick?: (i: number) => void }) {
  const lines = code.split("\n");
  return (
    <div className="code-block relative overflow-x-auto">
      {lines.map((line, i) => {
        const highlighted = highlightLines.includes(i);
        const clickable = !!onLineClick;
        return (
          <div
            key={i}
            onClick={() => onLineClick?.(i)}
            className={`flex gap-4 rounded px-2 py-0.5 transition-colors ${clickable ? "cursor-pointer hover:bg-white/5" : ""} ${highlighted ? "bg-neon-pink/20 border-l-2 border-neon-pink" : ""}`}
          >
            <span className="select-none text-muted-foreground/50 w-6 text-right">{i + 1}</span>
            <span className="whitespace-pre">{line || " "}</span>
          </div>
        );
      })}
    </div>
  );
}

export function Scoreboard() {
  const { state, setActiveTeam, updateTeam } = useStore();
  if (state.mode !== "team") return null;
  const sorted = [...state.teams].sort((a, b) => b.score - a.score);
  return (
    <div className="sticky top-0 z-30 backdrop-blur-xl bg-background/60 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap gap-2 justify-center">
        {sorted.map((t) => {
          const originalIdx = state.teams.findIndex((team) => team.id === t.id);
          const isActive = state.activeTeamId === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTeam(t.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm md:text-base font-semibold transition-all border cursor-pointer
                ${isActive
                  ? "glass scale-105"
                  : "glass border-transparent hover:border-white/20 hover:bg-white/5"
                }`}
              style={
                isActive
                  ? {
                      borderColor: `var(--${t.color})`,
                      boxShadow: `0 0 15px var(--${t.color})`,
                    }
                  : undefined
              }
            >
              <span className="text-xs bg-white/10 text-muted-foreground px-1.5 py-0.5 rounded font-mono">
                {originalIdx + 1}
              </span>
              <span className="text-xl">{t.emoji}</span>
              <span>{t.name}</span>
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  const val = prompt(`Edit XP for ${t.name}:`, String(t.score));
                  if (val !== null) {
                    const parsed = parseInt(val, 10);
                    if (!isNaN(parsed)) {
                      updateTeam(t.id, { score: Math.max(0, parsed) });
                    }
                  }
                }}
                className="text-neon-cyan font-mono hover:underline cursor-pointer ml-1 px-1.5 py-0.5 rounded hover:bg-white/10 flex items-center gap-1"
                title="Click to edit XP"
              >
                {t.score} XP
                <Pencil className="w-3 h-3 opacity-60 hover:opacity-100 transition-opacity" />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function DifficultyBadge({ d }: { d: "easy" | "medium" | "hard" }) {
  const map = {
    easy: { emoji: "🟢", label: "EASY", color: "text-neon-green" },
    medium: { emoji: "🟡", label: "MEDIUM", color: "text-neon-yellow" },
    hard: { emoji: "🔴", label: "HARD", color: "text-neon-pink" },
  };
  const m = map[d];
  return <span className={`text-sm font-bold tracking-widest ${m.color}`}>{m.emoji} {m.label}</span>;
}

export function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 font-semibold">
      ← Back to Dashboard
    </button>
  );
}
