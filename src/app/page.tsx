"use client";

import Image from "next/image";

export default function HomePage() {
  const name = "Sheeza Fatima";

  return (
    <main className="max-w-6xl mx-auto p-6">
      {/* Hero Section */}
      <section className="text-center py-16">
        <Image
          src="/profile.jpg"
          alt={`${name} Profile`}
          width={150}
          height={150}
          className="rounded-full mx-auto shadow-lg"
        />
        <h1 className="text-5xl font-bold mt-6 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
          {name} Photography
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Capturing moments, one click at a time 📸
        </p>
        <div className="mt-6">
          <a
            href="/gallery"
            className="px-6 py-3 bg-pink-600 text-white rounded-xl shadow hover:opacity-90"
          >
            View Gallery
          </a>
        </div>
      </section>

      {/* About Section */}
      <section className="mt-16 text-center">
        <h2 className="text-3xl font-bold mb-4">About Me</h2>
        <p className="max-w-2xl mx-auto text-gray-600">
          Hi, I’m {name}, a passionate photographer who loves to capture nature,
          portraits, and special moments. Through my lens, I tell stories that
          last forever.
        </p>
      </section>
    </main>
  );
}
