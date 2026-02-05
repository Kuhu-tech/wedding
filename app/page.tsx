"use client";

import { motion } from "framer-motion";

const scrollToSection = (id: string) => {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
};

const galleryImages = [
  { id: 1, alt: "Ceremony", emoji: "💒" },
  { id: 2, alt: "Reception", emoji: "🎉" },
  { id: 3, alt: "Couple", emoji: "💑" },
  { id: 4, alt: "Details", emoji: "💐" },
  { id: 5, alt: "Cake", emoji: "🎂" },
  { id: 6, alt: "Dance", emoji: "💃" },
];

const wishes = [
  { id: 1, text: "Wishing you both a lifetime of love and happiness!", name: "Sarah", bg: "bg-rose-50" },
  { id: 2, text: "So happy for you both! Congratulations on your special day.", name: "Michael", bg: "bg-amber-50" },
  { id: 3, text: "May your love grow stronger with each passing year.", name: "Emily", bg: "bg-pink-50" },
  { id: 4, text: "Beautiful couple! Best wishes for your future together.", name: "David", bg: "bg-stone-100" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-50 via-amber-50/30 to-stone-50">
      {/* Hero Section */}
      <section id="hero" className="relative overflow-hidden px-4 pb-16 pt-8 sm:px-6 sm:pb-24 sm:pt-12">
        {/* Decorative floral elements */}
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

            {/* Couple image card */}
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

      {/* Our Story Section */}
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

      {/* Gallery Section */}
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

      {/* Events Section */}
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

      {/* RSVP Section */}
      <section id="rsvp" className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-3xl bg-white p-8 shadow-xl"
          >
            <h2 className="mb-6 text-center font-serif text-2xl font-bold text-stone-800">
              RSVP
            </h2>
            <form className="space-y-5">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-stone-700">Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-xl border border-stone-200 bg-stone-50/50 px-4 py-3 text-sm focus:border-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-200"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-stone-700">Attendance</label>
                <div className="flex gap-3">
                  <label className="flex flex-1 cursor-pointer items-center justify-center rounded-xl border-2 border-rose-200 bg-rose-50 py-3 text-sm font-medium text-rose-800 transition-colors has-[:checked]:border-rose-400 has-[:checked]:bg-rose-100">
                    <input type="radio" name="attendance" value="yes" className="sr-only" />
                    Joyfully Accept
                  </label>
                  <label className="flex flex-1 cursor-pointer items-center justify-center rounded-xl border-2 border-stone-200 py-3 text-sm font-medium text-stone-600 transition-colors has-[:checked]:border-stone-400 has-[:checked]:bg-stone-100">
                    <input type="radio" name="attendance" value="no" className="sr-only" />
                    Regretfully Decline
                  </label>
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-stone-700">Message</label>
                <textarea
                  rows={4}
                  placeholder="Leave a message for the couple..."
                  className="w-full rounded-xl border border-stone-200 bg-stone-50/50 px-4 py-3 text-sm focus:border-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-200"
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full rounded-full bg-gradient-to-r from-rose-300 to-rose-500 py-4 font-medium text-white shadow-md transition-shadow hover:shadow-lg"
              >
                Submit
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Wishes Wall Section */}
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
    </main>
  );
}
