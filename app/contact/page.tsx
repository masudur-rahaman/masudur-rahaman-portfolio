"use client";

import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function Contact() {
  const { lang } = useLanguage();

  const content = {
    en: {
      heading: "Let’s Build Something Amazing",
      sub: "Have a SaaS idea or need backend expertise? Let’s talk.",
      name: "Full Name",
      email: "Email Address",
      message: "Project Details",
      sending: "Sending...",
      send: "Send Message",
      success: "Message Sent 🚀",
      close: "Close",
    },
    bn: {
      heading: "চলুন কিছু অসাধারণ তৈরি করি",
      sub: "আপনার SaaS আইডিয়া আছে বা ব্যাকএন্ড সহায়তা দরকার? চলুন কথা বলি।",
      name: "পূর্ণ নাম",
      email: "ইমেইল ঠিকানা",
      message: "প্রজেক্টের বিস্তারিত",
      sending: "পাঠানো হচ্ছে...",
      send: "বার্তা পাঠান",
      success: "বার্তা সফলভাবে পাঠানো হয়েছে 🚀",
      close: "বন্ধ করুন",
    },
  };

  const t = content[lang];

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        setSuccess(true);
        setForm({ name: "", email: "", message: "" });
      }
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <main className="relative pt-40 pb-32 px-6 
    bg-white text-black 
    dark:bg-[#020617] dark:text-white
    overflow-hidden transition-colors duration-500">

      {/* Background Glow */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-purple-600/20 blur-[150px] rounded-full animate-pulse" />
      <div className="absolute bottom-0 -right-40 w-[500px] h-[500px] bg-indigo-600/20 blur-[150px] rounded-full animate-pulse" />

      <div className="max-w-5xl mx-auto relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h1 className="text-4xl md:text-6xl font-bold leading-[1.4] pt-2">
            <span
              className="bg-gradient-to-r from-indigo-400 to-purple-500"
              style={{
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {t.heading}
            </span>
          </h1>

          <p className="text-gray-600 dark:text-gray-400 mt-6 text-lg leading-[1.8]">
            {t.sub}
          </p>
        </motion.div>

        <GlowCard>
          <form onSubmit={handleSubmit} className="space-y-8">

            <Input
              label={t.name}
              name="name"
              value={form.name}
              onChange={handleChange}
            />

            <Input
              label={t.email}
              name="email"
              value={form.email}
              onChange={handleChange}
            />

            <TextArea
              label={t.message}
              name="message"
              value={form.message}
              onChange={handleChange}
            />

            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={loading}
              className="w-full py-4 rounded-xl font-semibold
              bg-gradient-to-r from-indigo-500 to-purple-500
              hover:shadow-xl hover:shadow-indigo-500/30
              transition-all duration-300 text-white"
            >
              {loading ? t.sending : t.send}
            </motion.button>

          </form>
        </GlowCard>

      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="bg-white dark:bg-[#020617] 
              border border-black/10 dark:border-white/10
              p-12 rounded-3xl text-center shadow-2xl"
            >
              <h2 className="text-3xl font-bold text-indigo-500 mb-4">
                {t.success}
              </h2>

              <button
                onClick={() => setSuccess(false)}
                className="px-6 py-2 rounded-lg bg-indigo-500 text-white"
              >
                {t.close}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}

/* ================= GLOW CARD ================= */

function GlowCard({ children }: any) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const background = useTransform(
    [mouseX, mouseY],
    ([x, y]) =>
      `radial-gradient(600px at ${x}px ${y}px, rgba(139,92,246,0.15), transparent 80%)`
  );

  return (
    <motion.div
      onMouseMove={(e: any) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
      }}
      style={{ background }}
      className="relative p-12 rounded-3xl 
      border border-black/10 dark:border-white/10
      bg-black/5 dark:bg-white/5 
      backdrop-blur-xl overflow-hidden"
    >
      {children}
    </motion.div>
  );
}

/* ================= INPUT ================= */

function Input({ label, name, value, onChange }: any) {
  return (
    <div className="relative">
      <input
        name={name}
        value={value}
        onChange={onChange}
        placeholder=" "
        required
        className="peer w-full p-4 bg-transparent 
        border border-black/20 dark:border-white/20
        rounded-xl outline-none 
        focus:border-indigo-500 transition"
      />
      <label
        className="absolute left-4 -top-3 text-sm 
        text-indigo-500 bg-white dark:bg-[#020617] px-2
        peer-placeholder-shown:top-4 
        peer-placeholder-shown:text-gray-500
        peer-placeholder-shown:text-base
        peer-focus:-top-3 
        peer-focus:text-sm 
        peer-focus:text-indigo-500
        transition-all"
      >
        {label}
      </label>
    </div>
  );
}

/* ================= TEXTAREA ================= */

function TextArea({ label, name, value, onChange }: any) {
  return (
    <div className="relative">
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        rows={5}
        placeholder=" "
        required
        className="peer w-full p-4 bg-transparent 
        border border-black/20 dark:border-white/20
        rounded-xl outline-none 
        focus:border-indigo-500 transition"
      />
      <label
        className="absolute left-4 -top-3 text-sm 
        text-indigo-500 bg-white dark:bg-[#020617] px-2
        peer-placeholder-shown:top-4 
        peer-placeholder-shown:text-gray-500
        peer-placeholder-shown:text-base
        peer-focus:-top-3 
        peer-focus:text-sm 
        peer-focus:text-indigo-500
        transition-all"
      >
        {label}
      </label>
    </div>
  );
}
