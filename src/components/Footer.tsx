"use client";

import { InstagramLogo, WhatsappLogo, MapPin } from "@phosphor-icons/react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-fg py-16">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        {/* Top CTA */}
        <div className="mb-14 flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          <h3 className="font-[family-name:var(--font-display)] text-3xl font-medium text-bg md:text-4xl">
            Cada noche es unica.
            <br />
            <em className="text-pink">Reserva la tuya.</em>
          </h3>
          <a
            href="#reservar"
            className="rounded-full border-2 border-bg/30 px-8 py-4 font-[family-name:var(--font-heading)] text-sm font-semibold text-bg transition-all duration-200 hover:border-bg hover:bg-bg hover:text-fg active:scale-[0.97]"
          >
            Reservar mesa
          </a>
        </div>

        <div className="h-px bg-bg/10" />

        {/* Bottom */}
        <div className="mt-10 flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <div className="flex items-center gap-4">
            <img src="/images/logo.jpg" alt="Runfla" className="h-10 w-auto rounded-md brightness-150" />
            <div className="flex items-center gap-2 font-[family-name:var(--font-body)] text-sm text-bg/50">
              <MapPin size={14} className="text-pink" />
              <span>Palermo, Buenos Aires</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full border border-bg/15 text-bg/50 transition-colors hover:border-pink/40 hover:text-pink" aria-label="Instagram">
              <InstagramLogo size={18} />
            </a>
            <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full border border-bg/15 text-bg/50 transition-colors hover:border-pink/40 hover:text-pink" aria-label="WhatsApp">
              <WhatsappLogo size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
