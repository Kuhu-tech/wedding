"use client";

import { motion } from "framer-motion";

const galleryImages = [
  { id: 1, alt: "Ceremony", emoji: "💒" },
  { id: 2, alt: "Reception", emoji: "🎉" },
  { id: 3, alt: "Couple", emoji: "💑" },
  { id: 4, alt: "Details", emoji: "💐" },
  { id: 5, alt: "Cake", emoji: "🎂" },
  { id: 6, alt: "Dance", emoji: "💃" },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center font-serif text-2xl font-bold text-stone-800 sm:text-3xl"
        >
          Gallery
        </motion.h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
          {galleryImages.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group relative aspect-square overflow-hidden rounded-2xl bg-white shadow-md transition-shadow hover:shadow-xl"
            >
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-rose-100 to-amber-100 text-5xl transition-transform duration-300 group-hover:scale-110 sm:text-6xl">
                {img.emoji}
              </div>
              <div className="absolute inset-0 bg-stone-900/0 transition-colors group-hover:bg-stone-900/10" />
              <p className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-stone-900/60 to-transparent px-3 py-2 text-center text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                {img.alt}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
