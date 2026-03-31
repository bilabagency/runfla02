"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="cocina" className="bg-warm py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-12 md:grid-cols-2 md:items-center md:gap-20">
          {/* Left - Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mb-4 font-[family-name:var(--font-body)] text-xs font-semibold tracking-[0.2em] text-pink-pale">
              NUESTRA COCINA
            </p>

            <h2 className="font-[family-name:var(--font-display)] text-3xl font-medium leading-tight tracking-tight text-cream md:text-5xl">
              Donde las tradiciones
              <br />
              se encuentran y
              <br />
              se <em>reinventan.</em>
            </h2>

            <p className="mt-8 max-w-[46ch] font-[family-name:var(--font-body)] text-base leading-relaxed text-cream/70">
              En Runfla creemos que los sabores no tienen pasaporte. Tomamos
              tecnicas de Asia, especias de Medio Oriente, productos argentinos y
              presentaciones europeas para crear platos que no encontras en
              ningun otro lugar.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6">
              {[
                { value: "8+", label: "Cocinas del mundo" },
                { value: "Mar-Sab", label: "20:00 a 00:30" },
                { value: "Palermo", label: "Buenos Aires" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="font-[family-name:var(--font-display)] text-2xl font-medium text-pink-pale">
                    {item.value}
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-body)] text-xs text-cream/40">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="#reservar"
              className="mt-10 inline-flex items-center justify-center rounded-full border-2 border-cream/30 px-7 py-3.5 font-[family-name:var(--font-heading)] text-sm font-semibold text-cream transition-all duration-200 hover:border-cream hover:bg-cream hover:text-warm active:scale-[0.97]"
            >
              Reservar mesa
            </a>
          </motion.div>

          {/* Right - Images */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 gap-3"
          >
            <div className="aspect-[3/4] overflow-hidden rounded-2xl">
              <img
                src="/images/dish-3.jpg"
                alt="Churros con cocktail"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-12 aspect-[3/4] overflow-hidden rounded-2xl">
              <img
                src="/images/dish-4.jpg"
                alt="Tartare fusion"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
