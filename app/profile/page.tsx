"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-50 to-white px-4 py-8">
      <div className="mx-auto max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-white p-8 shadow-lg"
        >
          <div className="mb-6 flex justify-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-pink-100 text-4xl">
              👤
            </div>
          </div>
          <h1 className="mb-2 text-center text-2xl font-bold text-gray-900">
            My Profile
          </h1>
          <p className="mb-6 text-center text-sm text-gray-500">
            Manage your account
          </p>

          <div className="space-y-3">
            <div className="rounded-lg bg-gray-50 px-4 py-3">
              <p className="text-xs text-gray-500">Email</p>
              <p className="font-medium">user@example.com</p>
            </div>
            <div className="rounded-lg bg-gray-50 px-4 py-3">
              <p className="text-xs text-gray-500">Orders</p>
              <p className="font-medium">0 orders</p>
            </div>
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
