"use client";

import { motion } from "framer-motion";

export default function EventsSection() {
  return (
    <section id="events" className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center font-serif text-2xl font-bold text-stone-800 sm:text-3xl"
        >
          Events
        </motion.h2>
        <div className="grid gap-6 sm:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-white p-8 shadow-lg transition-shadow hover:shadow-xl"
          >
            <div className="mb-4 text-4xl">⛪</div>
            <h3 className="mb-2 font-serif text-xl font-bold text-stone-800">Wedding Ceremony</h3>
            <p className="mb-1 text-sm font-medium text-rose-600">4:00 PM</p>
            <p className="text-sm text-stone-600">The Grand Plaza · Paris, France</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-white p-8 shadow-lg transition-shadow hover:shadow-xl"
          >
            <div className="mb-4 text-4xl">🍾</div>
            <h3 className="mb-2 font-serif text-xl font-bold text-stone-800">Reception</h3>
            <p className="mb-1 text-sm font-medium text-rose-600">7:00 PM</p>
            <p className="text-sm text-stone-600">The Grand Plaza Ballroom · Paris, France</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
