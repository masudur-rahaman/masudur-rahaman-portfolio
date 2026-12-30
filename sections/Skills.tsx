"use client";

import { motion } from "framer-motion";
import { IconType } from "react-icons";
import { VscVscode } from "react-icons/vsc";
import {
  SiJavascript,
  SiTypescript,
  SiNodedotjs,
  SiNextdotjs,
  SiReact,
  SiFlutter,
  SiMongodb,
  SiMysql,
  SiSocketdotio,
  SiAgora,
  SiTailwindcss,
  SiExpress,
  SiRedis,
  SiGit,
  SiGithub,
  SiPostman,
  SiDocker,
  SiFirebase,
  SiRender,
  SiVercel,
  SiNetlify,
} from "react-icons/si";
import { useLanguage } from "@/context/LanguageContext";

interface Skill {
  name: { en: string; bn: string };
  icon: IconType;
}

interface Category {
  title: { en: string; bn: string };
  skills: Skill[];
}

export default function Skills() {
  const { lang } = useLanguage();

  const categories: Category[] = [
    {
      title: {
        en: "Backend & Cloud Systems",
        bn: "ব্যাকএন্ড ও ক্লাউড সিস্টেম",
      },
      skills: [
        { name: { en: "Node.js", bn: "Node.js" }, icon: SiNodedotjs },
        { name: { en: "Express.js", bn: "Express.js" }, icon: SiExpress },
        { name: { en: "MongoDB", bn: "MongoDB" }, icon: SiMongodb },
        { name: { en: "MySQL", bn: "MySQL" }, icon: SiMysql },
        { name: { en: "Redis", bn: "Redis" }, icon: SiRedis },
        { name: { en: "Socket.io", bn: "Socket.io" }, icon: SiSocketdotio },
        { name: { en: "Agora SDK", bn: "Agora SDK" }, icon: SiAgora },
      ],
    },
    {
      title: {
        en: "Frontend Applications",
        bn: "ফ্রন্টএন্ড অ্যাপ্লিকেশন",
      },
      skills: [
        { name: { en: "React.js", bn: "React.js" }, icon: SiReact },
        { name: { en: "Next.js", bn: "Next.js" }, icon: SiNextdotjs },
        { name: { en: "Flutter", bn: "Flutter" }, icon: SiFlutter },
        { name: { en: "TypeScript", bn: "TypeScript" }, icon: SiTypescript },
        { name: { en: "JavaScript", bn: "JavaScript" }, icon: SiJavascript },
        { name: { en: "Tailwind CSS", bn: "Tailwind CSS" }, icon: SiTailwindcss },
      ],
    },
    {
      title: {
        en: "DevOps & Deployment",
        bn: "ডেভঅপস ও ডিপ্লয়মেন্ট",
      },
      skills: [
        { name: { en: "Git", bn: "Git" }, icon: SiGit },
        { name: { en: "GitHub", bn: "GitHub" }, icon: SiGithub },
        { name: { en: "Postman", bn: "Postman" }, icon: SiPostman },
        { name: { en: "Docker", bn: "Docker" }, icon: SiDocker },
        { name: { en: "Firebase", bn: "Firebase" }, icon: SiFirebase },
        { name: { en: "Render", bn: "Render" }, icon: SiRender },
        { name: { en: "Vercel", bn: "Vercel" }, icon: SiVercel },
        { name: { en: "Netlify", bn: "Netlify" }, icon: SiNetlify },
        { name: { en: "VS Code", bn: "VS Code" }, icon: VscVscode },
      ],
    },
  ];

  return (
    <section className="pt-40 pb-36 max-w-6xl mx-auto px-6 transition-colors duration-500">

      {/* Section Title */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold mb-24 text-center leading-[1.35]"
      >
        <span
          className="bg-gradient-to-r from-indigo-500 to-purple-600"
          style={{
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {lang === "bn" ? "প্রযুক্তিগত দক্ষতা" : "Technical Expertise"}
        </span>
      </motion.h2>

      <div className="space-y-24">
        {categories.map((category, i) => (
          <div key={i}>

            {/* Category Title */}
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-2xl font-semibold mb-12 text-indigo-600 dark:text-indigo-400"
            >
              {category.title[lang]}
            </motion.h3>

            {/* Skill Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10">

              {category.skills.map((skill, index) => {
                const Icon = skill.icon;

                return (
                  <motion.div
                    key={`${skill.name.en}-${index}`}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.06 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -10 }}
                    className="
                    group relative
                    rounded-2xl p-8
                    bg-white/80 dark:bg-white/5
                    backdrop-blur-xl
                    border border-black/10 dark:border-white/10
                    shadow-sm hover:shadow-2xl
                    transition-all duration-300
                    flex flex-col items-center justify-center gap-5"
                  >

                    {/* Glow Layer */}
                    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500">
                      <div className="absolute -inset-10 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 blur-2xl" />
                    </div>

                    <Icon
                      size={42}
                      aria-label={skill.name[lang]}
                      className="
                      text-indigo-600 dark:text-indigo-400
                      relative z-10
                      group-hover:scale-110
                      transition duration-300"
                    />

                    <p className="relative z-10 text-sm font-medium text-gray-700 dark:text-gray-300 text-center">
                      {skill.name[lang]}
                    </p>

                  </motion.div>
                );
              })}

            </div>

          </div>
        ))}
      </div>
    </section>
  );
}
