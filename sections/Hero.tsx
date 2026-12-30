"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { lang } = useLanguage();

  const content = {
    en: {
      badge: "🚀 Available For Freelance & Contract Projects",
      title1: "Building Scalable",
      highlight: "Applications",
      title2: "& Secure Backend Systems",
      subtitle:
        "Hi, I'm Masudur Rahaman — Full Stack Developer & Backend Specialist",
      desc:
        "I build modern web applications and secure backend architectures, including scalable APIs, real-time systems and automation engines designed for performance and production environments.",
      btn1: "View Projects",
      btn2: "Hire Me",
    },
    bn: {
      badge: "🚀 ফ্রিল্যান্স ও কন্ট্রাক্ট প্রজেক্টের জন্য উপলব্ধ",
      title1: "স্কেলযোগ্য",
      highlight: "অ্যাপ্লিকেশন",
      title2: "ও নিরাপদ ব্যাকএন্ড সিস্টেম তৈরি করি",
      subtitle:
        "আমি মাসুদুর রহমান — ফুল স্ট্যাক ডেভেলপার ও ব্যাকএন্ড স্পেশালিস্ট",
      desc:
        "আমি আধুনিক ওয়েব অ্যাপ্লিকেশন ও নিরাপদ ব্যাকএন্ড আর্কিটেকচার তৈরি করি। স্কেলযোগ্য API, রিয়েল-টাইম সিস্টেম ও অটোমেশন ইঞ্জিন যা প্রোডাকশন পরিবেশের জন্য প্রস্তুত।",
      btn1: "প্রজেক্ট দেখুন",
      btn2: "যোগাযোগ করুন",
    },
  };

  const t = content[lang];

  return (
    <section className="
    relative min-h-screen flex items-center justify-center px-6
    bg-white text-black
    dark:bg-[#020617] dark:text-white
    overflow-hidden transition-colors duration-500">

      {/* Premium Background Glow */}
      <div className="absolute w-[600px] h-[600px] bg-purple-600/20 dark:bg-purple-600/30 blur-[180px] -right-40 top-10 animate-pulse" />
      <div className="absolute w-[500px] h-[500px] bg-indigo-600/20 blur-[150px] -left-40 bottom-10 animate-pulse" />

      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-16 items-center relative z-10">

        {/* LEFT CONTENT */}
        <div>

          {/* Badge */}
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="
            inline-block text-sm px-4 py-1 rounded-full
            bg-purple-500/10 dark:bg-purple-600/20
            text-purple-600 dark:text-purple-400
            border border-purple-500/20"
          >
            {t.badge}
          </motion.span>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-extrabold mt-6 leading-[1.25]"
          >
            {t.title1}{" "}
            <span
              className="bg-gradient-to-r from-purple-500 via-indigo-500 to-purple-600"
              style={{
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {t.highlight}
            </span>
            <br />
            {t.title2}
          </motion.h1>

          {/* Subtitle */}
          <h2 className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mt-6">
            {t.subtitle}
          </h2>

          {/* Description */}
          <p className="mt-6 text-gray-700 dark:text-gray-300 leading-[1.8] max-w-xl">
            {t.desc}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-6 mt-10">

            <Link
              href="/projects"
              className="
              px-8 py-3 text-white
              bg-gradient-to-r from-purple-500 to-indigo-500
              rounded-xl hover:scale-105
              shadow-lg hover:shadow-purple-500/40
              transition-all duration-300"
            >
              {t.btn1}
            </Link>

            <Link
              href="/contact"
              className="
              px-8 py-3 rounded-xl
              border border-gray-400 dark:border-gray-500
              hover:border-purple-500
              hover:text-purple-600 dark:hover:text-purple-400
              transition"
            >
              {t.btn2}
            </Link>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.05 }}
          className="relative flex justify-center"
        >
          <div className="absolute w-80 h-80 bg-purple-600/20 blur-3xl rounded-full" />

          <Image
            src="/profile.png"
            alt="Masudur Rahaman"
            width={420}
            height={420}
            className="
            relative rounded-3xl shadow-2xl
            border border-black/10 dark:border-white/10"
            priority
          />
        </motion.div>

      </div>
    </section>
  );
}
