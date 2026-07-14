import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { StoreProvider, useStore } from "@/lib/store";
import { Landing } from "@/components/Landing";
import { TeamSetup } from "@/components/TeamSetup";
import { Dashboard } from "@/components/Dashboard";
import { OutputOracle } from "@/components/games/OutputOracle";
import { BugHunter } from "@/components/games/BugHunter";
import { FillCode } from "@/components/games/FillCode";
import { HumanVsComputer } from "@/components/games/HumanVsComputer";
import { RockPaperScissors } from "@/components/games/RockPaperScissors";
import { Attendance } from "@/components/games/Attendance";
import { RapidFire } from "@/components/games/RapidFire";
import { FinalBoss } from "@/components/games/FinalBoss";
import { Leaderboard } from "@/components/Leaderboard";

export const Route = createFileRoute("/")({
  component: Index,
});

function Router() {
  const { state, setActiveTeam } = useStore();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (state.mode !== "team") return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const idx = ["1", "2", "3", "4"].indexOf(e.key);
      if (idx >= 0 && state.teams[idx]) setActiveTeam(state.teams[idx].id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [state.mode, state.teams, setActiveTeam]);

  switch (state.screen) {
    case "home": return <Landing />;
    case "setup": return <TeamSetup />;
    case "dashboard": return <Dashboard />;
    case "output": return <OutputOracle />;
    case "bug": return <BugHunter />;
    case "fill": return <FillCode />;
    case "human": return <HumanVsComputer />;
    case "rps": return <RockPaperScissors />;
    case "attendance": return <Attendance />;
    case "rapid": return <RapidFire />;
    case "boss": return <FinalBoss />;
    case "leaderboard": return <Leaderboard />;
    default: return <Landing />;
  }
}

function Index() {
  return (
    <StoreProvider>
      <Router />
    </StoreProvider>
  );
}
