"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";

export default function Hero() {
  return (
    <section className="min-h-[100dvh] flex flex-col justify-between pt-16">
      {/* Top - headline */}
      <div className="mx-auto w-full max-w-[1400px] px-6 pt-16 md:px-10 md:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(3rem,9vw,8rem)] font-medium leading-[0.9] tracking-tight text-fg">
            Cocina de
            <br />
            <em className="text-pink">fusion</em>
          </h1>
          <div className="max-w-xs pb-2 md:text-right">
            <p className="font-[family-name:var(--font-body)] text-sm leading-relaxed text-muted-dark">
              Sabores de Asia, Medio Oriente, Latinoamerica y Europa
              convergen en cada plato.
            </p>
            <a
              href="#reservar"
              className="group mt-4 inline-flex items-center gap-2 font-[family-name:var(--font-heading)] text-sm font-semibold text-fg"
            >
              Reservar mesa
              <ArrowRight
                size={14}
                weight="bold"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom - hero image band */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="mt-12 grid grid-cols-3 gap-2 px-2 md:mt-16 md:gap-3 md:px-4"
      >
        <div className="aspect-[4/3] overflow-hidden rounded-t-2xl md:rounded-t-3xl">
          <img
            src="/images/dish-1.jpg"
            alt="Plato signature"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="aspect-[4/3] overflow-hidden rounded-t-2xl md:rounded-t-3xl">
          <img
            src="/images/dish-5.jpg"
            alt="Profiteroles"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="aspect-[4/3] overflow-hidden rounded-t-2xl md:rounded-t-3xl">
          <img
            src="/images/dish-3.jpg"
            alt="Churros trufados"
            className="h-full w-full object-cover"
          />
        </div>
      </motion.div>
    </section>
  );
}
