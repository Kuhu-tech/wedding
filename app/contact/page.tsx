"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-50 to-white px-4 py-8">
      <div className="mx-auto max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-white p-8 shadow-lg"
        >
          <h1 className="mb-2 text-2xl font-bold text-gray-900">Contact Us</h1>
          <p className="mb-6 text-sm text-gray-500">
            We&apos;d love to hear from you
          </p>

          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-200"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Message
              </label>
              <textarea
                rows={4}
                placeholder="Your message..."
                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-200"
              />
            </div>
            <motion.button
              whileTap={{ scale: 0.98 }}
              className="w-full rounded-full bg-gradient-to-r from-pink-300 to-pink-500 py-3 font-medium text-white"
            >
              Send Message
            </motion.button>
          </div>

          <Link
            href="/"
            className="mt-6 block text-center text-sm text-pink-600 hover:underline"
          >
            ← Back to Home
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
