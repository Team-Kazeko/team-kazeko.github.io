import { motion } from "framer-motion";
import type { TeamMember } from "@shared/schema";
import { User } from "lucide-react";

interface TeamMemberCardProps {
  member: TeamMember;
  index: number;
}

export function TeamMemberCard({ member, index }: TeamMemberCardProps) {
  const getObjectPosition = (_name: string) => {
    return "object-cover";
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="group relative bg-[#0a0a0a] rounded-xl overflow-hidden border border-white/5 hover:border-[#17dfd4] hover:shadow-[0_0_20px_rgba(23,223,212,0.2)] transition-all duration-300"
    >
      <div className="aspect-[3/4] overflow-hidden relative bg-gradient-to-b from-gray-800 to-black">
        {member.imageUrl ? (
          <img
            src={member.imageUrl}
            alt={member.name}
            className={`w-full h-full transition-transform duration-500 group-hover:scale-105 group-hover:contrast-110 ${getObjectPosition(member.name)}`}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-900 text-gray-700">
             <User size={64} />
          </div>
        )}
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
        
        {/* Role Badge */}
        <div className="absolute top-4 right-4 bg-black/80 backdrop-blur border border-[#17dfd4]/50 px-3 py-1 rounded text-[#17dfd4] font-tech text-xs uppercase font-bold tracking-wider shadow-lg">
          {member.role}
        </div>

        {/* Text Content */}
        <div className="absolute bottom-0 left-0 w-full p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="text-2xl font-tech font-bold text-white mb-2 leading-tight">
            {member.name}
          </h3>
          <p className="text-gray-400 text-sm font-light leading-relaxed line-clamp-3 group-hover:line-clamp-none transition-all">
            {member.bio}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
