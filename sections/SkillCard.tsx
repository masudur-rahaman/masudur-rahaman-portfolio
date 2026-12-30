"use client";

import { motion } from "framer-motion";
import { Skill } from "@/data/skills";

interface Props {
  skill: Skill;
  index: number;
}

export default function SkillCard({ skill, index }: Props) {
  const Icon = skill.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      viewport={{ once: true }}
      whileHover={{ y: -8, scale: 1.06 }}
      className="group relative border border-white/10
      bg-white/5 backdrop-blur-xl
      rounded-2xl p-10 flex items-center justify-center
      transition-all duration-300
      hover:border-indigo-500/40"
    >
      <div className="absolute inset-0 rounded-2xl
      opacity-0 group-hover:opacity-100
      bg-gradient-to-br from-indigo-500/20
      to-purple-500/20 blur-xl transition" />

      <Icon
        size={50}
        className="text-indigo-400 relative z-10
        group-hover:scale-110 transition"
      />
    </motion.div>
  );
}
