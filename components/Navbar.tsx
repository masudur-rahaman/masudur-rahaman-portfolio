"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Sun, Moon, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: "/", label: { en: "Home", bn: "হোম" } },
    { href: "/about", label: { en: "About", bn: "সম্পর্কে" } },
    { href: "/projects", label: { en: "Projects", bn: "প্রজেক্ট" } },
    { href: "/contact", label: { en: "Contact", bn: "যোগাযোগ" } },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const toggleLanguage = () => {
    setLang(lang === "en" ? "bn" : "en");
  };

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-xl
      bg-white/70 dark:bg-[#020617]/70
      border-b border-black/10 dark:border-white/10
      transition-colors duration-500">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link href="/" className="font-bold text-xl text-black dark:text-white">
          Masudur
        </Link>

        <div className="flex items-center gap-6">

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`transition-colors duration-300 ${
                    isActive(item.href)
                      ? "text-purple-500"
                      : "text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
                  }`}
                >
                  {item.label[lang]}
                </Link>
              </li>
            ))}
          </ul>

          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="relative w-10 h-10 flex items-center justify-center
            rounded-full border
            border-black/10 dark:border-white/10
            bg-black/5 dark:bg-white/5
            text-indigo-500"
          >
            <Globe size={18} />
            <span className="absolute -bottom-2 text-[10px] font-semibold text-black dark:text-white">
              {lang.toUpperCase()}
            </span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="w-10 h-10 flex items-center justify-center
            rounded-full border
            border-black/10 dark:border-white/10
            bg-black/5 dark:bg-white/5
            text-indigo-500"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden w-10 h-10 flex items-center justify-center
            rounded-full border
            border-black/10 dark:border-white/10
            bg-black/5 dark:bg-white/5 text-indigo-500"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
     <AnimatePresence>
  {open && (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="
        md:hidden
        absolute
        top-full
        left-0
        w-full
        bg-white
        dark:bg-[#020617]
        shadow-lg
        border-t border-black/10 dark:border-white/10
        z-50
      "
    >
      <ul className="flex flex-col gap-6 px-6 py-6">
        {navItems.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={() => setOpen(false)}
              className={`block ${
                isActive(item.href)
                  ? "text-purple-500"
                  : "text-gray-700 dark:text-gray-300"
              }`}
            >
              {item.label[lang]}
            </Link>
          </li>
        ))}
      </ul>
    </motion.div>
  )}
</AnimatePresence>


    </nav>
  );
}
