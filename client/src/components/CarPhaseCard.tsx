import { motion } from "framer-motion";

interface PhaseStats {
  dragCoefficient?: string;
  liftCoefficient?: string;
}

interface CarPhaseCardProps {
  phase: {
    id: string;
    phase: string;
    title: string;
    description: string;
    stats?: PhaseStats;
    has3DModel?: boolean;
  };
  isActive: boolean;
  onClick: () => void;
  index: number;
}

export function CarPhaseCard({ phase, isActive, onClick, index }: CarPhaseCardProps) {
  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12 }}
      onClick={onClick}
      className={`w-full text-left p-5 rounded-xl border transition-all duration-300 group relative overflow-hidden ${
        isActive
          ? "border-[#17dfd4] bg-[#17dfd4]/8 shadow-[0_0_24px_rgba(23,223,212,0.15)]"
          : "border-white/8 bg-[#0a0a0a] hover:border-[#17dfd4]/40 hover:bg-[#17dfd4]/5"
      }`}
    >
      {isActive && (
        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#17dfd4] to-[#01796f] rounded-full" />
      )}

      <span className={`font-tech text-[10px] uppercase tracking-[0.25em] mb-1.5 block ${isActive ? "text-[#17dfd4]" : "text-gray-600"}`}>
        {phase.phase}
      </span>

      <h4 className={`font-heading font-bold text-base uppercase tracking-tight mb-2 transition-colors ${
        isActive ? "text-white" : "text-gray-400 group-hover:text-gray-200"
      }`}>
        {phase.title}
      </h4>

      <p className={`text-xs leading-relaxed transition-colors ${
        isActive ? "text-gray-400" : "text-gray-600 group-hover:text-gray-500"
      }`}>
        {phase.description}
      </p>

      {isActive && phase.stats && (
        <div className="mt-3 pt-3 border-t border-[#17dfd4]/15 grid grid-cols-2 gap-3">
          {phase.stats.dragCoefficient && (
            <div>
              <p className="text-[#17dfd4] font-tech font-bold text-sm">Cd {phase.stats.dragCoefficient}</p>
              <p className="text-gray-600 font-tech text-[10px] uppercase tracking-wider">Drag</p>
            </div>
          )}
          {phase.stats.liftCoefficient && (
            <div>
              <p className="text-[#17dfd4] font-tech font-bold text-sm">Cl {phase.stats.liftCoefficient}</p>
              <p className="text-gray-600 font-tech text-[10px] uppercase tracking-wider">Lift</p>
            </div>
          )}
        </div>
      )}

      {phase.has3DModel && (
        <div className={`mt-3 flex items-center gap-1.5 ${isActive ? "opacity-100" : "opacity-40"}`}>
          <div className="w-1.5 h-1.5 rounded-full bg-[#17dfd4]" />
          <span className="text-[#17dfd4] font-tech text-[9px] uppercase tracking-widest">3D Model Available</span>
        </div>
      )}
    </motion.button>
  );
}
