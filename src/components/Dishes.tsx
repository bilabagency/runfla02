"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";

const dishes = [
  {
    image: "/images/dish-6.jpg",
    name: "Vitello tonnato reimaginado",
    origin: "Italia / Argentina",
  },
  {
    image: "/images/dish-10.jpg",
    name: "Berenjena za'atar",
    origin: "Medio Oriente",
  },
  {
    image: "/images/dish-2.jpg",
    name: "Torta de chocolate Runfla",
    origin: "Francia / Argentina",
  },
  {
    image: "/images/dish-8.jpg",
    name: "Mejillones & pan de campo",
    origin: "Argentina / Espana",
  },
  {
    image: "/images/dish-5.jpg",
    name: "Profiteroles pistacho",
    origin: "Francia / Turquia",
  },
  {
    image: "/images/dish-4.jpg",
    name: "Tartare nikkei",
    origin: "Japon / Peru",
  },
  {
    image: "/images/dish-9.jpg",
    name: "Tacos coleslaw ahumado",
    origin: "Mexico / Corea",
  },
  {
    image: "/images/dish-7.jpg",
    name: "Pollo vitello con puré verde",
    origin: "Italia / Argentina",
  },
];

export default function Dishes() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  return (
    <section id="platos" className="py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="mb-16 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 font-[family-name:var(--font-body)] text-xs font-semibold tracking-[0.2em] text-pink">
              LA CARTA
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl font-medium tracking-tight text-fg md:text-6xl">
              Platos que cuentan
              <br />
              <em>historias.</em>
            </h2>
          </div>
          <a
            href="#reservar"
            className="group inline-flex items-center gap-2 rounded-full border-2 border-fg px-6 py-3 font-[family-name:var(--font-heading)] text-sm font-semibold text-fg transition-all duration-200 hover:bg-fg hover:text-bg active:scale-[0.97]"
          >
            Reservar para probarlos
            <ArrowRight size={14} weight="bold" className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      {/* Horizontal scroll gallery */}
      <div ref={scrollRef} className="overflow-hidden">
        <motion.div
          style={{ x }}
          className="flex gap-5 px-6 md:gap-7 md:px-10"
        >
          {dishes.map((dish, i) => (
            <motion.div
              key={dish.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group w-[280px] shrink-0 md:w-[340px]"
            >
              <div className="aspect-[3/4] overflow-hidden rounded-2xl">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-4">
                <p className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.15em] text-pink">
                  {dish.origin.toUpperCase()}
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg font-medium text-fg">
                  {dish.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
