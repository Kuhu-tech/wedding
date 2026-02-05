"use client";

import { motion } from "framer-motion";

const scrollToSection = (id: string) => {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
};

export default function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden px-4 pb-16 pt-8 sm:px-6 sm:pb-24 sm:pt-12">
      <div className="absolute left-4 top-20 text-4xl opacity-20 sm:left-12 sm:text-5xl">🌸</div>
      <div className="absolute right-8 top-32 text-3xl opacity-20 sm:right-20 sm:text-4xl">🌺</div>
      <div className="absolute bottom-20 left-1/4 text-2xl opacity-15">🌷</div>
      <div className="absolute bottom-32 right-1/3 text-3xl opacity-15">💐</div>

      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="mb-2 font-serif text-sm italic text-rose-600 sm:text-base">
            A Journey of Eternal Love
          </p>
          <h1 className="mb-4 font-serif text-4xl font-bold italic text-stone-800 sm:text-5xl md:text-6xl">
            My Sister&apos;s Big Day
          </h1>
          <p className="mb-8 text-base text-rose-700/80 sm:text-lg">
            June 14, 2025 · Save the Date
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mx-auto max-w-lg overflow-hidden rounded-3xl bg-white shadow-xl"
          >
            <div className="aspect-[4/3] bg-gradient-to-br from-rose-100 to-amber-100">
              <div className="flex h-full items-center justify-center text-7xl sm:text-8xl">
                💒
              </div>
            </div>
            <div className="bg-rose-100/60 px-6 py-4 text-center">
              <span className="rounded-full bg-white/90 px-5 py-2 text-sm font-medium text-rose-800 shadow-sm">
                FOREVER & ALWAYS
              </span>
            </div>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => scrollToSection("#events")}
            className="mt-10 flex w-full max-w-sm items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-300 to-rose-500 px-8 py-4 font-medium text-white shadow-lg transition-shadow hover:shadow-xl"
          >
            <span>♥</span>
            Celebrate Love
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
