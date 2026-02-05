"use client";

import { motion } from "framer-motion";

export default function RsvpSection() {
  return (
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
  );
}
