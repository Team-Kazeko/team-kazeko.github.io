import { useState, useRef, useEffect, useCallback } from "react";
import { Play, RotateCcw, X } from "lucide-react";
import carTopDown from "@assets/KAZEKO_DPSD_Entry_1780777007336.png";
import { ReactionTest } from "@/components/ReactionTest";

function CheckeredFlag({ className }: { className?: string }) {
  const filled = [
    [7, 4], [13, 4],
    [10, 7], [16, 7],
    [7, 10], [13, 10],
  ];
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <line x1="5" y1="3" x2="5" y2="21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <rect x="7" y="4" width="12" height="9" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      {filled.map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="3" height="3" fill="currentColor" />
      ))}
    </svg>
  );
}

type RaceCar = {
  id: string;
  name: string;
  finishTime: number;
  deltaMs: number | null;
  peakSpeed: { ms: string; kmh: string };
  peakAccel: { g: string; ms2: string };
  color: string;
};

const raceCars: RaceCar[] = [
  {
    id: "hayate-11",
    name: "Hayate 11",
    finishTime: 1.4834,
    deltaMs: null,
    peakSpeed: { ms: "15.67", kmh: "56.4" },
    peakAccel: { g: "8.56", ms2: "84.0" },
    color: "#2a9d8f",
  },
  {
    id: "hayate-12",
    name: "Hayate 12",
    finishTime: 1.4515,
    deltaMs: -31.9,
    peakSpeed: { ms: "15.84", kmh: "57.0" },
    peakAccel: { g: "8.56", ms2: "84.0" },
    color: "#2ee6a6",
  },
  {
    id: "hayate-14",
    name: "Hayate 14",
    finishTime: 1.4312,
    deltaMs: -20.3,
    peakSpeed: { ms: "15.95", kmh: "57.4" },
    peakAccel: { g: "8.56", ms2: "84.0" },
    color: "#17dfd4",
  },
];

const SLOWEST_DURATION = 4500; // ms of playback for the slowest car
const maxFinish = Math.max(...raceCars.map((c) => c.finishTime));

function StatCard({
  label,
  value,
  sub,
  color,
  badge,
}: {
  label: string;
  value: string;
  sub: string;
  color: string;
  badge?: string | null;
}) {
  return (
    <div
      className="relative bg-[#0a0a0a] border border-white/10 rounded-xl p-6 overflow-hidden"
      data-testid={`card-stat-${label.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: color }} />
      <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-tech mb-3">{label}</p>
      <div className="flex items-center gap-3 mb-2">
        <span className="text-4xl md:text-5xl font-heading font-bold tracking-tight" style={{ color }}>
          {value}
        </span>
        {badge && (
          <span className="px-2 py-1 rounded-md bg-[#2ee6a6]/15 border border-[#2ee6a6]/40 text-[#2ee6a6] font-tech font-bold text-xs">
            {badge}
          </span>
        )}
      </div>
      <p className="text-xs text-gray-500 font-tech">{sub}</p>
    </div>
  );
}

export function TrackRaceTime() {
  const [activeId, setActiveId] = useState<string>("hayate-11");
  const [raceState, setRaceState] = useState<"idle" | "racing" | "finished">("idle");
  const [progress, setProgress] = useState<Record<string, number>>({
    "hayate-11": 0,
    "hayate-12": 0,
    "hayate-14": 0,
  });

  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);

  const activeCar = raceCars.find((c) => c.id === activeId)!;

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    startRef.current = null;
  }, []);

  useEffect(() => stopLoop, [stopLoop]);

  const startRace = useCallback(() => {
    stopLoop();
    setProgress({ "hayate-11": 0, "hayate-12": 0, "hayate-14": 0 });
    setRaceState("racing");

    const durations: Record<string, number> = {};
    raceCars.forEach((c) => {
      durations[c.id] = (c.finishTime / maxFinish) * SLOWEST_DURATION;
    });
    const longest = Math.max(...Object.values(durations));

    const tick = (now: number) => {
      if (startRef.current === null) startRef.current = now;
      const elapsed = now - startRef.current;

      const next: Record<string, number> = {};
      raceCars.forEach((c) => {
        next[c.id] = Math.min(elapsed / durations[c.id], 1);
      });
      setProgress(next);

      if (elapsed >= longest) {
        setRaceState("finished");
        stopLoop();
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [stopLoop]);

  const clearRace = useCallback(() => {
    stopLoop();
    setProgress({ "hayate-11": 0, "hayate-12": 0, "hayate-14": 0 });
    setRaceState("idle");
  }, [stopLoop]);

  return (
    <div>
      <h3 className="text-3xl font-heading font-bold text-white mb-2 uppercase tracking-tighter">
        Track <span className="text-[#17dfd4]">Race Time</span>
      </h3>
      <p className="text-gray-500 font-tech text-sm mb-8">
        Predicted performance from our simulations across every design iteration.
      </p>

      {/* Car selector buttons */}
      <div className="flex flex-wrap gap-3 mb-8">
        {raceCars.map((car) => (
          <button
            key={car.id}
            onClick={() => setActiveId(car.id)}
            data-testid={`button-racecar-${car.id}`}
            className={`px-5 py-2.5 rounded-lg font-tech font-bold text-xs uppercase tracking-widest border transition-all duration-200 ${
              activeId === car.id
                ? "bg-[#17dfd4] text-black border-[#17dfd4] shadow-[0_0_12px_rgba(23,223,212,0.4)]"
                : "border-white/10 text-gray-400 hover:border-[#17dfd4]/40 hover:text-[#17dfd4]"
            }`}
          >
            {car.name}
          </button>
        ))}
      </div>

      {/* Stat cards for the active car */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
        <StatCard
          label="Predicted Finish Time"
          value={activeCar.finishTime.toFixed(4)}
          sub="seconds · see model note below"
          color="#17dfd4"
          badge={activeCar.deltaMs !== null ? `${activeCar.deltaMs}ms` : null}
        />
        <StatCard
          label="Peak Speed"
          value={activeCar.peakSpeed.ms}
          sub={`m/s · ${activeCar.peakSpeed.kmh} km/h`}
          color="#f97316"
        />
        <StatCard
          label="Peak Accel"
          value={activeCar.peakAccel.g}
          sub={`G's at launch · ${activeCar.peakAccel.ms2} m/s²`}
          color="#ec4899"
        />
      </div>

      <p className="text-[10px] text-gray-600 font-tech mb-12 leading-relaxed">
        Model note: Finish times are predicted from aerodynamic drag and lift coefficients combined with
        launch acceleration in a simulated 20m race. Lower drag across iterations yields faster times.
      </p>

      {/* === HEAD-TO-HEAD RACE REPLAY === */}
      <div className="relative bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 md:p-8 overflow-hidden">
        {/* Cyan to pine-green top border */}
        <div
          className="absolute top-0 left-0 right-0 h-[3px]"
          style={{ background: "linear-gradient(90deg, #17dfd4, #01796f)" }}
        />

        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8">
          <h4 className="text-xl md:text-2xl font-heading font-bold text-white uppercase tracking-widest flex items-center gap-3">
            <CheckeredFlag className="w-6 h-6 text-[#17dfd4]" /> Head-to-Head Race Replay
          </h4>

          <div className="flex items-start gap-6">
            <div className="space-y-1 text-right">
              {raceCars.map((car) => (
                <p key={car.id} className="font-tech text-sm" style={{ color: car.color }}>
                  {car.name}: {car.finishTime.toFixed(4)}s
                </p>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={startRace}
                disabled={raceState === "racing"}
                data-testid="button-race-play"
                className="flex items-center gap-2 px-4 py-2 rounded-lg font-tech font-bold text-xs uppercase tracking-widest border border-[#17dfd4]/40 text-[#17dfd4] hover:bg-[#17dfd4]/10 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                {raceState === "finished" ? (
                  <>
                    <RotateCcw className="w-4 h-4" /> Replay
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" /> Play
                  </>
                )}
              </button>
              <button
                onClick={clearRace}
                data-testid="button-race-clear"
                className="flex items-center gap-2 px-4 py-2 rounded-lg font-tech font-bold text-xs uppercase tracking-widest border border-white/15 text-gray-400 hover:border-white/30 hover:text-white transition-all"
              >
                <X className="w-4 h-4" /> Clear
              </button>
            </div>
          </div>
        </div>

        {/* Race lanes */}
        <div className="space-y-4">
          {raceCars.map((car) => {
            const p = progress[car.id] ?? 0;
            return (
              <div
                key={car.id}
                data-testid={`lane-${car.id}`}
                className="relative h-16 rounded-xl border bg-black/40 overflow-hidden"
                style={{
                  borderColor: `${car.color}55`,
                  boxShadow: p > 0 ? `inset 0 0 30px ${car.color}18` : "none",
                }}
              >
                <span
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-10 font-tech text-sm font-bold uppercase tracking-wider pointer-events-none"
                  style={{ color: car.color, textShadow: `0 0 14px ${car.color}aa` }}
                >
                  {car.name}
                </span>

                <div className="absolute inset-y-0 right-0 left-[150px] pr-4">
                  <div className="relative h-full">
                    <img
                      src={carTopDown}
                      alt={`${car.name} marker`}
                      className="absolute top-1/2 h-10 w-auto"
                      style={{
                        left: `${p * 100}%`,
                        transform: `translate(-${p * 100}%, -50%)`,
                        filter:
                          car.color === "#ffffff"
                            ? "brightness(1.6) saturate(0)"
                            : `drop-shadow(0 0 8px ${car.color})`,
                      }}
                    />
                  </div>
                </div>

                {/* finish line */}
                <div
                  className="absolute right-3 top-2 bottom-2 w-[2px] rounded"
                  style={{ background: `${car.color}66` }}
                />
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 mt-6">
          {raceCars.map((car) => (
            <div key={car.id} className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full" style={{ background: car.color }} />
              <span className="font-tech text-xs text-gray-400">
                {car.name} — {car.finishTime.toFixed(4)}s
              </span>
            </div>
          ))}
        </div>
      </div>

      <ReactionTest />
    </div>
  );
}
