"use client";

import { motion } from "framer-motion";

export default function OurStorySection() {
  return (
    <section id="our-story" className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-white/80 p-8 shadow-lg backdrop-blur-sm sm:p-12"
        >
          <div className="mb-6 text-center text-4xl">🌹</div>
          <h2 className="mb-6 text-center font-serif text-2xl font-bold text-stone-800 sm:text-3xl">
            Celebrating Sarah & James
          </h2>
          <p className="text-center leading-relaxed text-stone-600">
            Their love story began with a chance meeting and has blossomed into a beautiful journey.
            Join us as we celebrate their commitment to each other and the beginning of forever.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
