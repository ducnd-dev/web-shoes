"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1684918652908-8c5b4a154781?auto=format&fit=crop&w=1920&h=800&q=85";

export function HeroBanner() {
  return (
    <section className="relative w-full overflow-hidden bg-neutral-900">
      <div className="relative aspect-[21/9] min-h-[280px] w-full sm:min-h-[320px] md:min-h-[400px]">
        <Image
          src={HERO_IMAGE}
          alt="Premium sneakers"
          fill
          className="object-cover opacity-70"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Step Into Style
          </h1>
          <p className="mt-4 max-w-md text-lg text-white/90">
            Discover premium sneakers and lifestyle footwear. Quality and design for every step.
          </p>
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8"
          >
            <Link
              href="/products"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-white px-6 text-sm font-medium text-black hover:bg-white/90"
            >
              Shop Now
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
