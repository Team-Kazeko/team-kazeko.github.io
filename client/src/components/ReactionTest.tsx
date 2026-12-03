import { useState, useRef, useCallback, useEffect } from "react";
import { Timer, RotateCcw } from "lucide-react";

type Phase = "idle" | "arming" | "set" | "go" | "result" | "false";

const LIGHT_INTERVAL = 750;

export function ReactionTest() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [litCount, setLitCount] = useState(0);
  const [reaction, setReaction] = useState<number | null>(null);
  const [best, setBest] = useState<number | null>(null);

  const timers = useRef<number[]>([]);
  const goTime = useRef<number>(0);

  const clearTimers = useCallback(() => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const start = useCallback(() => {
    clearTimers();
    setReaction(null);
    setLitCount(0);
    setPhase("arming");

    for (let i = 1; i <= 5; i++) {
      timers.current.push(window.setTimeout(() => setLitCount(i), i * LIGHT_INTERVAL));
    }
    timers.current.push(window.setTimeout(() => setPhase("set"), 5 * LIGHT_INTERVAL));

    const randomDelay = 900 + Math.random() * 2600;
    timers.current.push(
      window.setTimeout(() => {
        setLitCount(0);
        setPhase("go");
        goTime.current = performance.now();
      }, 5 * LIGHT_INTERVAL + randomDelay)
    );
  }, [clearTimers]);

  const handleReact = useCallback(() => {
    if (phase === "arming" || phase === "set") {
      clearTimers();
      setLitCount(0);
      setPhase("false");
      return;
    }
    if (phase === "go") {
      const rt = Math.round(performance.now() - goTime.current);
      setReaction(rt);
      setBest((b) => (b === null ? rt : Math.min(b, rt)));
      setPhase("result");
      return;
    }
    start();
  }, [phase, start, clearTimers]);

  const message = {
    idle: "Tap the panel to start",
    arming: "Wait for it…",
    set: "Lights out coming…",
    go: "GO — tap now!",
    result: reaction !== null ? `${reaction} ms` : "",
    false: "Jump start! Too early.",
  }[phase];

  const rating =
    reaction === null
      ? ""
      : reaction < 200
      ? "Lightning reflexes ⚡"
      : reaction < 300
      ? "Race-ready"
      : reaction < 450
      ? "Solid"
      : "Keep practising";

  const allLit = litCount === 5;

  return (
    <div className="mt-6">
      <h4 className="text-lg font-heading font-bold text-white uppercase tracking-widest mb-1 flex items-center gap-2">
        <Timer className="w-5 h-5 text-[#17dfd4]" /> Reaction Test
      </h4>
      <p className="text-gray-500 font-tech text-xs mb-4">
        F1 start-lights drill — wait for the lights to go out, then tap as fast as you can.
      </p>

      <div
        role="button"
        tabIndex={0}
        onClick={handleReact}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            handleReact();
          }
        }}
        data-testid="panel-reaction-test"
        className={`relative cursor-pointer select-none rounded-2xl border bg-[#0a0a0a] px-6 py-8 transition-colors duration-200 ${
          phase === "go"
            ? "border-[#2ee6a6]/60 bg-[#06140f]"
            : phase === "false"
            ? "border-red-500/50"
            : "border-white/10 hover:border-[#17dfd4]/40"
        }`}
      >
        {/* Lights */}
        <div className="flex justify-center gap-3 md:gap-5 mb-6">
          {[0, 1, 2, 3, 4].map((i) => {
            const on = i < litCount;
            const go = phase === "go";
            return (
              <span
                key={i}
                data-testid={`light-${i}`}
                className="w-10 h-10 md:w-14 md:h-14 rounded-full border-2 transition-all duration-150"
                style={
                  go
                    ? {
                        background: "#2ee6a6",
                        borderColor: "#2ee6a6",
                        boxShadow: "0 0 22px #2ee6a6",
                      }
                    : on
                    ? {
                        background: "#ff2d2d",
                        borderColor: "#ff5b5b",
                        boxShadow: "0 0 22px rgba(255,45,45,0.8)",
                      }
                    : {
                        background: "#1a1a1a",
                        borderColor: "rgba(255,255,255,0.08)",
                      }
                }
              />
            );
          })}
        </div>

        <div className="text-center">
          <p
            className={`font-heading font-bold tracking-tight ${
              phase === "result" ? "text-4xl md:text-5xl" : "text-xl md:text-2xl"
            }`}
            style={{
              color:
                phase === "go"
                  ? "#2ee6a6"
                  : phase === "false"
                  ? "#ff5b5b"
                  : phase === "result"
                  ? "#17dfd4"
                  : allLit
                  ? "#ff5b5b"
                  : "#ffffff",
            }}
            data-testid="text-reaction-message"
          >
            {message}
          </p>
          {phase === "result" && (
            <p className="text-gray-400 font-tech text-sm mt-2">{rating}</p>
          )}
        </div>

        {(phase === "result" || phase === "false") && (
          <p className="text-center text-gray-600 font-tech text-xs mt-4 flex items-center justify-center gap-2">
            <RotateCcw className="w-3.5 h-3.5" /> Tap to try again
          </p>
        )}
      </div>

      {best !== null && (
        <p className="mt-3 font-tech text-xs text-gray-400">
          Best:{" "}
          <span className="text-[#2ee6a6] font-bold" data-testid="text-reaction-best">
            {best} ms
          </span>
        </p>
      )}
    </div>
  );
}
