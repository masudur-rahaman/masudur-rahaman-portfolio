"use client";

import Reveal from "@/components/Reveal";
import Skills from "@/components/Skills";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function About() {
  const { lang } = useLanguage();

  const content = {
    en: {
      heroTitle1: "Designing Systems That Scale",
      heroTitle2: "Not Just Code That Runs",
      heroDesc:
        "I'm Masudur Rahaman — a backend-focused engineer building scalable, secure and production-ready systems for startups and growing businesses. My work centers around API architecture, real-time infrastructures and automation engines designed for long-term reliability.",
      approach: "My Approach",
      approachP1:
        "I collaborate closely with founders and product teams to translate complex ideas into maintainable and scalable software systems.",
      approachP2:
        "For me, engineering is not just about writing features — it's about building architecture that supports growth, performance and long-term evolution.",
      role: "Full Stack Developer • Backend Specialist",
      stack: "Node.js Architecture • API Design • Real-Time Systems",
      expertiseTitle: "Professional Journey",
      philosophy:
        "Scalable software isn’t accidental — it’s intentionally engineered with clarity, structure and long-term vision.",
    },
    bn: {
      heroTitle1: "স্কেলযোগ্য সিস্টেম ডিজাইন করি",
      heroTitle2: "শুধু কোড নয়, স্থায়ী সমাধান",
      heroDesc:
        "আমি মাসুদুর রহমান — একজন ব্যাকএন্ড-কেন্দ্রিক ইঞ্জিনিয়ার। স্টার্টআপ ও ব্যবসার জন্য নিরাপদ, স্কেলযোগ্য এবং প্রোডাকশন-রেডি সিস্টেম তৈরি করি।",
      approach: "আমার কাজের ধরণ",
      approachP1:
        "আমি প্রতিষ্ঠাতা ও প্রোডাক্ট টিমের সাথে ঘনিষ্ঠভাবে কাজ করে জটিল আইডিয়াকে স্কেলযোগ্য সফটওয়্যারে রূপ দিই।",
      approachP2:
        "আমার কাছে ইঞ্জিনিয়ারিং মানে শুধু ফিচার লেখা নয় — বরং দীর্ঘমেয়াদি স্থায়িত্ব নিশ্চিত করা।",
      role: "ফুল স্ট্যাক ডেভেলপার • ব্যাকএন্ড স্পেশালিস্ট",
      stack: "Node.js আর্কিটেকচার • API ডিজাইন • রিয়েল-টাইম সিস্টেম",
      expertiseTitle: "পেশাগত যাত্রা",
      philosophy:
        "স্কেলযোগ্য সফটওয়্যার কাকতালীয় নয় — এটি সুপরিকল্পিত ও দীর্ঘমেয়াদি দৃষ্টিভঙ্গির ফল।",
    },
  };

  const t = content[lang];

  return (
    <main className="relative pt-40 pb-32 max-w-6xl mx-auto px-6 transition-colors duration-500">

      {/* HERO SECTION */}
      <Reveal>
        <motion.div
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.3 }}
          className="
            p-12
            rounded-3xl
            border border-black/10 dark:border-white/10
            bg-white
            dark:bg-[#0f172a]
            dark:shadow-[0_0_60px_rgba(99,102,241,0.15)]
            backdrop-blur-xl
            mb-24
          "
        >
          <h1 className="text-4xl md:text-6xl font-bold leading-[1.4] mb-8">

            <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
              {t.heroTitle1}
            </span>

            <br />

            <span className="text-gray-900 dark:text-white">
              {t.heroTitle2}
            </span>
          </h1>

          <p className="text-gray-600 dark:text-gray-400 text-lg leading-[1.8] max-w-3xl">
            {t.heroDesc}
          </p>
        </motion.div>
      </Reveal>

      {/* GRID SECTION */}
      <div className="grid md:grid-cols-2 gap-16 items-start mb-32">

        <Reveal>
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="
              p-10
              rounded-3xl
              border border-black/10 dark:border-white/10
              bg-white
              dark:bg-[#0f172a]
              backdrop-blur-xl
            "
          >
            <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">
              {t.approach}
            </h2>

            <p className="text-gray-600 dark:text-gray-400 leading-[1.8]">
              {t.approachP1}
            </p>

            <p className="text-gray-600 dark:text-gray-400 leading-[1.8] mt-6">
              {t.approachP2}
            </p>
          </motion.div>
        </Reveal>

        <Reveal>
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="
              p-12
              rounded-3xl
              border border-black/10 dark:border-white/10
              bg-gradient-to-br
              from-indigo-100
              to-purple-100
              dark:from-indigo-500/25
              dark:to-purple-500/25
              backdrop-blur-xl
              text-center
            "
          >
            <h3 className="text-3xl font-bold mb-3 text-gray-900 dark:text-white">
              Masudur Rahaman
            </h3>

            <p className="text-indigo-600 dark:text-indigo-400 font-medium mb-3">
              {t.role}
            </p>

            <p className="text-gray-700 dark:text-gray-300">
              {t.stack}
            </p>
          </motion.div>
        </Reveal>

      </div>

      {/* SKILLS */}
      <Skills />

      {/* JOURNEY TITLE */}
      <Reveal>
        <h2 className="text-3xl font-semibold mt-32 mb-16 text-gray-900 dark:text-white">
          {t.expertiseTitle}
        </h2>
      </Reveal>

      {/* PHILOSOPHY CARD */}
      <Reveal>
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="
            p-16
            rounded-3xl
            border border-black/10 dark:border-white/10
            bg-white
            dark:bg-[#0f172a]
            dark:shadow-[0_0_60px_rgba(139,92,246,0.15)]
            backdrop-blur-xl
            text-center
          "
        >
          <p className="
            text-2xl
            italic
            text-gray-800
            dark:text-white
            leading-[1.8]
            max-w-3xl
            mx-auto
          ">
            “{t.philosophy}”
          </p>
        </motion.div>
      </Reveal>

    </main>
  );
}
