"use client";

import { motion } from "framer-motion";
import { Code2, Database, Zap } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Services() {
  const { lang } = useLanguage();

  const content = {
    en: {
      heading: "Services I Offer",
      subheading:
        "Delivering scalable applications and secure backend systems engineered for performance, reliability and modern production environments.",
      services: [
        {
          icon: Code2,
          title: "Full Stack Application Development",
          description:
            "Modern web applications, SaaS platforms and custom dashboards built with scalable architecture, clean UI structure and production-ready code.",
        },
        {
          icon: Database,
          title: "Scalable Backend Architecture",
          description:
            "Secure REST APIs, authentication systems, database design and high-performance server infrastructures engineered for reliability and growth.",
        },
        {
          icon: Zap,
          title: "Real-Time & Automation Systems",
          description:
            "Event-driven systems, real-time applications and automation engines designed for speed, concurrency and seamless performance.",
        },
      ],
    },
    bn: {
      heading: "আমি যে সেবা প্রদান করি",
      subheading:
        "স্কেলযোগ্য অ্যাপ্লিকেশন ও নিরাপদ ব্যাকএন্ড সিস্টেম তৈরি করি যা পারফরম্যান্স, নির্ভরযোগ্যতা এবং আধুনিক প্রোডাকশন পরিবেশের জন্য উপযোগী।",
      services: [
        {
          icon: Code2,
          title: "ফুল স্ট্যাক অ্যাপ্লিকেশন ডেভেলপমেন্ট",
          description:
            "স্কেলযোগ্য আর্কিটেকচার, পরিষ্কার UI এবং প্রোডাকশন-রেডি কোড সহ আধুনিক ওয়েব অ্যাপ্লিকেশন, SaaS প্ল্যাটফর্ম ও কাস্টম ড্যাশবোর্ড তৈরি করি।",
        },
        {
          icon: Database,
          title: "স্কেলযোগ্য ব্যাকএন্ড আর্কিটেকচার",
          description:
            "নিরাপদ REST API, অথেনটিকেশন সিস্টেম, ডাটাবেস ডিজাইন এবং উচ্চ-ক্ষমতাসম্পন্ন সার্ভার অবকাঠামো তৈরি করি যা দীর্ঘমেয়াদে নির্ভরযোগ্য।",
        },
        {
          icon: Zap,
          title: "রিয়েল-টাইম ও অটোমেশন সিস্টেম",
          description:
            "ইভেন্ট-ড্রিভেন সিস্টেম, রিয়েল-টাইম অ্যাপ্লিকেশন এবং অটোমেশন ইঞ্জিন তৈরি করি যা দ্রুততা ও পারফরম্যান্স নিশ্চিত করে।",
        },
      ],
    },
  };

  const t = content[lang];

  return (
    <section className="
    relative pt-40 pb-32 px-6 overflow-hidden
    bg-white text-black
    dark:bg-[#020617] dark:text-white
    transition-colors duration-500">

      {/* Background Glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-600/10 dark:bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600/10 dark:bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* ================= Heading ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold leading-[1.35] pt-2">
            <span
              className="bg-gradient-to-r from-indigo-500 to-purple-600"
              style={{
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {t.heading}
            </span>
          </h2>

          <p className="text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto text-lg leading-[1.8]">
            {t.subheading}
          </p>
        </motion.div>

        {/* ================= Service Cards ================= */}
        <div className="grid md:grid-cols-3 gap-12">

          {t.services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -12, scale: 1.04 }}
                className="
                group relative
                bg-white/70 dark:bg-white/5
                backdrop-blur-xl
                p-10 rounded-3xl
                border border-black/10 dark:border-white/10
                hover:border-purple-500/40
                transition-all duration-300"
              >

                {/* Hover Glow */}
                <div className="absolute inset-0 rounded-3xl
                opacity-0 group-hover:opacity-100
                bg-gradient-to-br from-indigo-500/10
                to-purple-500/10 blur-xl transition" />

                {/* Icon */}
                <div className="relative z-10 mb-8">
                  <div className="
                  w-16 h-16 flex items-center justify-center
                  rounded-2xl
                  bg-gradient-to-br from-indigo-500/10 to-purple-500/10
                  text-indigo-600 dark:text-indigo-400
                  group-hover:scale-110
                  transition">
                    <Icon size={32} />
                  </div>
                </div>

                {/* Title */}
                <h3 className="relative z-10 text-2xl font-semibold mb-4 leading-[1.4]">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="relative z-10 text-gray-600 dark:text-gray-400 leading-[1.8]">
                  {service.description}
                </p>

              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
