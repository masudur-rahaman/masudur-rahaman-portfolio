"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { BsWhatsapp } from "react-icons/bs";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { lang } = useLanguage();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const background = useTransform(
    [mouseX, mouseY],
    ([x, y]) =>
      `radial-gradient(600px at ${x}px ${y}px, rgba(139,92,246,0.12), transparent 80%)`
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const year = new Date().getFullYear();

  const content = {
    en: {
      role: "FULL STACK DEVELOPER • BACKEND SPECIALIST",
      desc: `Building scalable applications and secure backend systems
      including APIs, real-time infrastructures and automation
      solutions designed for production environments.`,
      copyright: `Engineered for Performance.`,
      back: "Back to top",
    },
    bn: {
      role: "ফুল স্ট্যাক ডেভেলপার • ব্যাকএন্ড স্পেশালিস্ট",
      desc: `স্কেলযোগ্য অ্যাপ্লিকেশন ও নিরাপদ ব্যাকএন্ড সিস্টেম তৈরি করি,
      যার মধ্যে রয়েছে API, রিয়েল-টাইম অবকাঠামো ও অটোমেশন সমাধান।`,
      copyright: `উচ্চ পারফরম্যান্সের জন্য নির্মিত।`,
      back: "উপরে যান",
    },
  };

  const t = content[lang];

  return (
    <motion.footer
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
      }}
      style={{ background }}
      className="
        relative
        mt-40
        overflow-hidden
        bg-white
        dark:bg-[#020617]
        text-gray-900
        dark:text-white
        transition-colors
        duration-500
      "
    >
      {/* Glow Background */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, -50, 0] }}
          transition={{ duration: 18, repeat: Infinity }}
          className="absolute -top-40 left-1/4 w-[700px] h-[700px]
          bg-indigo-500/20 blur-[200px] rounded-full"
        />
        <motion.div
          animate={{ x: [0, -80, 0], y: [0, 60, 0] }}
          transition={{ duration: 22, repeat: Infinity }}
          className="absolute bottom-0 right-1/4 w-[700px] h-[700px]
          bg-purple-500/20 blur-[200px] rounded-full"
        />
      </div>

      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-indigo-500 to-transparent animate-pulse" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-28">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center gap-16"
        >
          <div className="max-w-md text-center md:text-left">

            <h2 className="text-3xl font-bold leading-[1.4]">
              <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
                Masudur Rahaman
              </span>
            </h2>

            <span className="text-xs text-indigo-600 dark:text-indigo-400 tracking-widest block mt-2">
              {t.role}
            </span>

            <p className="text-gray-600 dark:text-gray-400 mt-5 leading-[1.8]">
              {t.desc}
            </p>
          </div>

          <div className="flex gap-8">
            <SocialIcon href="mailto:masudur1888@gmail.com">
              <Mail size={22} />
            </SocialIcon>

            <SocialIcon href="https://wa.me/918159981888">
              <BsWhatsapp size={22} />
            </SocialIcon>

            <SocialIcon href="https://github.com/Masud3332">
              <Github size={22} />
            </SocialIcon>

            <SocialIcon href="https://linkedin.com/in/masudur-rahaman-534660248">
              <Linkedin size={22} />
            </SocialIcon>
          </div>
        </motion.div>

        <div className="border-t border-black/10 dark:border-white/10 my-16" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-600 dark:text-gray-400">

          <p>
            © {year} Masudur Rahaman — {t.copyright}
          </p>

          <motion.button
            whileHover={{ y: -6 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            className="
              group flex items-center gap-3 px-5 py-2
              rounded-full
              border border-black/10 dark:border-white/10
              bg-gray-100 dark:bg-white/5
              backdrop-blur-xl
              text-indigo-600 dark:text-indigo-400
              transition
            "
          >
            {t.back}
            <ArrowUp size={16} className="group-hover:-translate-y-1 transition" />
          </motion.button>

        </div>
      </div>
    </motion.footer>
  );
}

/* SOCIAL ICON */

function SocialIcon({ href, children }: any) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.9 }}
      className="
        group relative w-12 h-12 flex items-center justify-center
        rounded-2xl
        border border-black/10 dark:border-white/10
        bg-gray-100 dark:bg-white/5
        backdrop-blur-xl
        text-indigo-600 dark:text-indigo-400
        transition-all duration-300 overflow-hidden
      "
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500">
        <div className="absolute -inset-10 bg-gradient-to-br from-indigo-500/30 to-purple-500/30 blur-2xl" />
      </div>

      <div className="relative z-10 group-hover:scale-125 transition">
        {children}
      </div>
    </motion.a>
  );
}
