import { useState } from "react";
import { useStore } from "@/lib/store";
import { BackButton, GlassCard, NeonButton, Scoreboard } from "../ui-bits";

export function Attendance() {
  const { setScreen } = useStore();
  const [total, setTotal] = useState("40");
  const [attended, setAttended] = useState("28");
  const [showLogic, setShowLogic] = useState(false);

  const T = parseInt(total) || 0;
  const A = parseInt(attended) || 0;
  const pct = T > 0 ? (A / T) * 100 : 0;
  const valid = T > 0 && A >= 0 && A <= T;

  // classes to attend continuously to reach 75%: (0.75T - A) / 0.25, ceil
  let mustAttend = 0;
  if (valid && pct < 75) {
    // (A + x) / (T + x) >= 0.75  → x >= (0.75T - A) / 0.25
    mustAttend = Math.ceil((0.75 * T - A) / 0.25);
    if (mustAttend < 0) mustAttend = 0;
  }
  // safely miss: (A) / (T + x) >= 0.75 → x <= A/0.75 - T
  let canMiss = 0;
  if (valid && pct >= 75) {
    canMiss = Math.floor(A / 0.75 - T);
    if (canMiss < 0) canMiss = 0;
  }

  let msg = "";
  let vibe = "";
  if (valid) {
    if (pct >= 85) { msg = "You're living dangerously comfortable 😎"; vibe = "text-neon-green"; }
    else if (pct >= 75) { msg = "Safe... but don't get too confident 👀"; vibe = "text-neon-yellow"; }
    else { msg = "Mission Recovery Mode Activated 🚨"; vibe = "text-neon-pink"; }
  }

  return (
    <div className="min-h-screen">
      <Scoreboard />
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-6"><BackButton onClick={() => setScreen("dashboard")} /></div>

        <div className="text-center mb-8">
          <div className="text-sm font-mono text-neon-orange tracking-widest mb-1">// ATTENDANCE_SURVIVAL 😂</div>
          <h1 className="text-3xl md:text-5xl font-black">Can I Bunk Tomorrow?</h1>
        </div>

        <GlassCard className="mb-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-muted-foreground mb-2">TOTAL CLASSES</label>
              <input type="number" value={total} onChange={(e) => setTotal(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-3xl font-mono font-black outline-none focus:ring-2 focus:ring-neon-cyan" />
            </div>
            <div>
              <label className="block text-sm font-bold text-muted-foreground mb-2">CLASSES ATTENDED</label>
              <input type="number" value={attended} onChange={(e) => setAttended(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-3xl font-mono font-black outline-none focus:ring-2 focus:ring-neon-cyan" />
            </div>
          </div>
        </GlassCard>

        {valid && (
          <GlassCard className="mb-6 text-center animate-pop-in">
            <div className="text-muted-foreground text-sm mb-2">YOUR ATTENDANCE</div>
            <div className={`text-7xl md:text-9xl font-black ${vibe}`}>{pct.toFixed(1)}%</div>
            <div className={`text-xl md:text-3xl font-bold mt-4 ${vibe}`}>{msg}</div>
            <div className="mt-6 grid md:grid-cols-2 gap-4">
              {pct < 75 && (
                <div className="glass rounded-xl p-4">
                  <div className="text-sm text-muted-foreground">TO REACH 75% ATTEND</div>
                  <div className="text-4xl font-black text-neon-yellow">{mustAttend} more</div>
                  <div className="text-xs text-muted-foreground">continuous classes</div>
                </div>
              )}
              {pct >= 75 && (
                <div className="glass rounded-xl p-4">
                  <div className="text-sm text-muted-foreground">YOU CAN SAFELY BUNK</div>
                  <div className="text-4xl font-black text-neon-green">{canMiss}</div>
                  <div className="text-xs text-muted-foreground">classes and stay ≥ 75%</div>
                </div>
              )}
            </div>
          </GlassCard>
        )}

        <div className="text-center mb-6">
          <NeonButton variant="ghost" onClick={() => setShowLogic((s) => !s)}>{showLogic ? "HIDE" : "SHOW"} THE C LOGIC 💻</NeonButton>
        </div>

        {showLogic && (
          <GlassCard className="animate-pop-in">
            <pre className="code-block text-sm md:text-base">{`#include <stdio.h>
int main() {
    int total, attended;
    printf("Total classes: ");
    scanf("%d", &total);
    printf("Attended: ");
    scanf("%d", &attended);

    float pct = ((float)attended / total) * 100;
    printf("Attendance: %.1f%%\\n", pct);

    if (pct < 75) {
        int need = 0;
        while (((float)(attended + need) / (total + need)) * 100 < 75) {
            need++;
        }
        printf("Attend %d more classes continuously.\\n", need);
    } else {
        int miss = 0;
        while (((float)attended / (total + miss + 1)) * 100 >= 75) {
            miss++;
        }
        printf("You can safely miss %d classes.\\n", miss);
    }
    return 0;
}`}</pre>
            <div className="mt-4 grid md:grid-cols-2 gap-3 text-sm">
              <div>🧠 Concepts used:</div>
              <div className="text-muted-foreground">
                • Variables · int, float<br />
                • Type casting <span className="font-mono text-neon-cyan">(float)</span><br />
                • Arithmetic operators<br />
                • while loops · Conditions (if/else)<br />
                • scanf & printf
              </div>
            </div>
          </GlassCard>
        )}
      </div>
    </div>
  );
}
