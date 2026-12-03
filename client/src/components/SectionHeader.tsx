import { motion } from "framer-motion";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
}

export function SectionHeader({ title, subtitle, align = "center" }: SectionHeaderProps) {
  const alignmentClass = 
    align === "left" ? "text-left items-start" : 
    align === "right" ? "text-right items-end" : 
    "text-center items-center";

  return (
    <div className={`flex flex-col gap-3 mb-12 ${alignmentClass}`}>
      {subtitle && (
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[#17dfd4] font-tech uppercase tracking-[0.2em] text-sm font-bold"
        >
          {subtitle}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-white uppercase"
      >
        {title}
      </motion.h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="h-1 bg-gradient-to-r from-[#01796f] to-[#17dfd4] w-24 mt-2"
      />
    </div>
  );
}
