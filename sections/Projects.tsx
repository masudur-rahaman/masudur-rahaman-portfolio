"use client";

import { motion } from "framer-motion";
import { Github, Shield } from "lucide-react";
import { projects } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";

export default function Projects() {
  const { lang } = useLanguage();

  return (
    <section className="relative pt-40 pb-36 px-6 transition-colors duration-500">

      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,#6366f120_1px,transparent_0)] bg-[size:40px_40px] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold text-center mb-24 leading-[1.35]"
        >
          <span
            className="bg-gradient-to-r from-indigo-500 to-purple-600"
            style={{
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {lang === "bn"
              ? "ব্যাকএন্ড সিস্টেম ও ফ্রন্টএন্ড অ্যাপ্লিকেশন"
              : "Backend Systems & Frontend Applications"}
          </span>
        </motion.h2>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title.en}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="
                group relative
                rounded-3xl
                bg-white dark:bg-[#0f172a]
                border border-black/5 dark:border-white/10
                shadow-md hover:shadow-2xl
                transition-all duration-300
                overflow-hidden
              "
            >

              {/* Hover Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none">
                <div className="absolute -inset-10 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 blur-2xl" />
              </div>

              {/* Tagline Block */}
              <div className="h-36 flex items-center justify-center text-center px-6
              bg-gradient-to-br from-indigo-500/10 to-purple-500/10">
                <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                  {project.tagline[lang]}
                </p>
              </div>

              {/* Content */}
              <div className="p-8">

                {/* Title + NDA */}
                <div className="flex justify-between items-start mb-4 gap-4">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white leading-[1.4]">
                    {project.title[lang]}
                  </h3>

                  {project.confidential && (
                    <span className="
                      flex items-center gap-1
                      text-xs font-medium
                      bg-purple-500/15
                      text-purple-600 dark:text-purple-300
                      px-2 py-1 rounded-full
                      border border-purple-500/30
                    ">
                      <Shield size={12} />
                      NDA
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                  {project.desc[lang]}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="
                        text-xs px-3 py-1 rounded-full
                        bg-indigo-500/10
                        text-indigo-600 dark:text-indigo-300
                        border border-indigo-500/20
                      "
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Github Button */}
                {!project.confidential && project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      inline-flex items-center gap-2
                      px-4 py-2 text-sm font-medium
                      rounded-lg
                      border border-gray-300 dark:border-gray-600
                      text-gray-700 dark:text-gray-300
                      hover:border-indigo-500
                      hover:text-indigo-600 dark:hover:text-indigo-400
                      hover:scale-105
                      transition-all duration-300
                    "
                  >
                    <Github size={16} />
                    {lang === "bn" ? "কোড দেখুন" : "View Code"}
                  </a>
                )}

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
