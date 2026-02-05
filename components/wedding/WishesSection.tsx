"use client";

import { motion } from "framer-motion";

const wishes = [
  { id: 1, text: "Wishing you both a lifetime of love and happiness!", name: "Sarah", bg: "bg-rose-50" },
  { id: 2, text: "So happy for you both! Congratulations on your special day.", name: "Michael", bg: "bg-amber-50" },
  { id: 3, text: "May your love grow stronger with each passing year.", name: "Emily", bg: "bg-pink-50" },
  { id: 4, text: "Beautiful couple! Best wishes for your future together.", name: "David", bg: "bg-stone-100" },
];

export default function WishesSection() {
  return (
    <section id="wishes" className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center font-serif text-2xl font-bold text-stone-800 sm:text-3xl"
        >
          Wishes
        </motion.h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {wishes.map((wish, i) => (
            <motion.div
              key={wish.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-2xl p-6 shadow-md transition-shadow hover:shadow-lg ${wish.bg}`}
            >
              <p className="mb-4 font-serif text-sm italic text-stone-700">&ldquo;{wish.text}&rdquo;</p>
              <p className="text-xs font-medium text-stone-500">— {wish.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
