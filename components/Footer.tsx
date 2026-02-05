"use client";

export default function Footer() {
  return (
    <footer className="border-t border-rose-200/50 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="flex gap-4 text-2xl">
            <span className="transition-transform hover:scale-110">🌸</span>
            <span className="transition-transform hover:scale-110">💐</span>
            <span className="transition-transform hover:scale-110">🌹</span>
          </div>
          <div>
            <h3 className="font-serif text-xl font-bold text-stone-800">
              Sarah & James
            </h3>
            <p className="mt-1 font-serif text-sm italic text-rose-600">
              Forever & Always
            </p>
          </div>
          <p className="text-sm text-stone-500">
            Made with love for our special day
          </p>
          <p className="text-xs text-stone-400">
            ♥ June 14, 2025
          </p>
        </div>
      </div>
    </footer>
  );
}
