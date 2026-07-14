import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Screen =
  | "home"
  | "setup"
  | "dashboard"
  | "output"
  | "bug"
  | "fill"
  | "human"
  | "rps"
  | "attendance"
  | "rapid"
  | "boss"
  | "leaderboard";

export interface Team {
  id: string;
  name: string;
  emoji: string;
  color: string;
  score: number;
}

export interface GameState {
  mode: "solo" | "team" | null;
  soloName: string;
  teams: Team[];
  activeTeamId: string | null;
  screen: Screen;
}

const defaultTeams: Team[] = [
  { id: "t1", name: "Team Fire", emoji: "🔥", color: "neon-orange", score: 0 },
  { id: "t2", name: "Team Thunder", emoji: "⚡", color: "neon-yellow", score: 0 },
  { id: "t3", name: "Team Rocket", emoji: "🚀", color: "neon-cyan", score: 0 },
  { id: "t4", name: "Team Hackers", emoji: "💻", color: "neon-green", score: 0 },
];

const defaultState: GameState = {
  mode: null,
  soloName: "",
  teams: defaultTeams,
  activeTeamId: null,
  screen: "home",
};

interface StoreContext {
  state: GameState;
  setScreen: (s: Screen) => void;
  setMode: (m: "solo" | "team") => void;
  setSoloName: (n: string) => void;
  updateTeam: (id: string, patch: Partial<Team>) => void;
  setTeams: (teams: Team[]) => void;
  setActiveTeam: (id: string | null) => void;
  addPoints: (points: number, teamId?: string) => void;
  resetScores: () => void;
  fullReset: () => void;
}

const Ctx = createContext<StoreContext | null>(null);

const STORAGE_KEY = "cquest-state-v1";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameState>(defaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setState({ ...defaultState, ...parsed, screen: parsed.screen === "home" ? "home" : parsed.screen });
      }
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }, [state, hydrated]);

  const api: StoreContext = {
    state,
    setScreen: (screen) => setState((s) => ({ ...s, screen })),
    setMode: (mode) => setState((s) => ({ ...s, mode })),
    setSoloName: (soloName) => setState((s) => ({ ...s, soloName })),
    updateTeam: (id, patch) =>
      setState((s) => ({ ...s, teams: s.teams.map((t) => (t.id === id ? { ...t, ...patch } : t)) })),
    setTeams: (teams) => setState((s) => ({ ...s, teams })),
    setActiveTeam: (id) => setState((s) => ({ ...s, activeTeamId: id })),
    addPoints: (points, teamId) =>
      setState((s) => {
        const target = teamId ?? s.activeTeamId ?? s.teams[0]?.id;
        if (s.mode === "team" && target) {
          return { ...s, teams: s.teams.map((t) => (t.id === target ? { ...t, score: Math.max(0, t.score + points) } : t)) };
        }
        // solo: just tally on team[0] as a proxy
        return { ...s, teams: s.teams.map((t, i) => (i === 0 ? { ...t, score: Math.max(0, t.score + points) } : t)) };
      }),
    resetScores: () => setState((s) => ({ ...s, teams: s.teams.map((t) => ({ ...t, score: 0 })) })),
    fullReset: () => setState(defaultState),
  };

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore outside StoreProvider");
  return ctx;
}
