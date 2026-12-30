"use client";

import { motion } from "framer-motion";

export default function Loader() {
  return (
    <div
      className="
        fixed inset-0
        bg-white
        dark:bg-[#020617]
        flex items-center justify-center
        z-[9999]
        transition-colors duration-500
      "
    >
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="
          text-4xl font-bold
          bg-gradient-to-r from-indigo-500 to-purple-600
          bg-clip-text text-transparent
        "
      >
        Masudur Portfolio
      </motion.h1>
    </div>
  );
}
