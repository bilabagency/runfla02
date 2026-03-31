"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CaretLeft, CaretRight, Clock, Users } from "@phosphor-icons/react";

const DAYS = ["Lu", "Ma", "Mi", "Ju", "Vi", "Sa", "Do"];
const TIMES = ["20:00", "20:30", "21:00", "21:30", "22:00", "22:30", "23:00"];
const GUESTS = [1, 2, 3, 4, 5, 6, 7, 8];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  const day = new Date(year, month, 1).getDay();
  return day === 0 ? 6 : day - 1;
}

const MONTH_NAMES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

export default function Reservation() {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedGuests, setSelectedGuests] = useState<number>(2);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

  const prevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(currentYear - 1); }
    else setCurrentMonth(currentMonth - 1);
    setSelectedDay(null);
  };

  const nextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(currentYear + 1); }
    else setCurrentMonth(currentMonth + 1);
    setSelectedDay(null);
  };

  const isPast = (day: number) => {
    const d = new Date(currentYear, currentMonth, day);
    const t = new Date(); t.setHours(0, 0, 0, 0);
    return d < t;
  };

  const isSunday = (day: number) => new Date(currentYear, currentMonth, day).getDay() === 0;

  return (
    <section id="reservar" className="py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Header */}
          <div className="mb-16 text-center">
            <p className="mb-3 font-[family-name:var(--font-body)] text-xs font-semibold tracking-[0.2em] text-pink">
              RESERVAS
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl font-medium tracking-tight text-fg md:text-6xl">
              Tu mesa te esta <em>esperando.</em>
            </h2>
            <p className="mx-auto mt-4 max-w-md font-[family-name:var(--font-body)] text-base text-muted-dark">
              Martes a Sabado, de 20:00 a 00:30. Palermo, Buenos Aires.
            </p>
          </div>

          {/* Reservation card */}
          <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_24px_48px_-12px_rgba(26,23,22,0.08)]">
            <div className="grid md:grid-cols-2">
              {/* Left - Calendar */}
              <div className="border-b border-border p-6 md:border-b-0 md:border-r md:p-8">
                <div className="mb-5 flex items-center justify-between">
                  <button onClick={prevMonth} className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-dark transition-colors hover:border-fg hover:text-fg">
                    <CaretLeft size={14} />
                  </button>
                  <p className="font-[family-name:var(--font-heading)] text-sm font-semibold text-fg">
                    {MONTH_NAMES[currentMonth]} {currentYear}
                  </p>
                  <button onClick={nextMonth} className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-dark transition-colors hover:border-fg hover:text-fg">
                    <CaretRight size={14} />
                  </button>
                </div>

                <div className="mb-1 grid grid-cols-7 gap-1">
                  {DAYS.map((d) => (
                    <div key={d} className="py-1.5 text-center font-[family-name:var(--font-body)] text-[11px] font-medium text-muted">
                      {d}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: firstDay }).map((_, i) => <div key={`e-${i}`} />)}
                  {Array.from({ length: daysInMonth }).map((_, i) => {
                    const day = i + 1;
                    const disabled = isPast(day) || isSunday(day);
                    const selected = selectedDay === day;
                    return (
                      <button
                        key={day}
                        disabled={disabled}
                        onClick={() => setSelectedDay(day)}
                        className={`flex h-9 items-center justify-center rounded-full font-[family-name:var(--font-body)] text-sm transition-all duration-200 ${
                          selected
                            ? "bg-pink font-semibold text-white"
                            : disabled
                            ? "cursor-not-allowed text-muted/30"
                            : "text-fg hover:bg-cream"
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>

                {/* Time */}
                <div className="mt-6">
                  <div className="mb-2 flex items-center gap-1.5">
                    <Clock size={12} className="text-muted" />
                    <span className="font-[family-name:var(--font-body)] text-[11px] font-medium text-muted">HORARIO</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {TIMES.map((t) => (
                      <button
                        key={t}
                        onClick={() => setSelectedTime(t)}
                        className={`rounded-full px-3 py-1.5 font-[family-name:var(--font-body)] text-xs transition-all duration-200 ${
                          selectedTime === t
                            ? "bg-pink font-medium text-white"
                            : "bg-cream text-muted-dark hover:bg-cream-dark"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Guests */}
                <div className="mt-5">
                  <div className="mb-2 flex items-center gap-1.5">
                    <Users size={12} className="text-muted" />
                    <span className="font-[family-name:var(--font-body)] text-[11px] font-medium text-muted">COMENSALES</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {GUESTS.map((g) => (
                      <button
                        key={g}
                        onClick={() => setSelectedGuests(g)}
                        className={`flex h-8 w-8 items-center justify-center rounded-full font-[family-name:var(--font-body)] text-xs transition-all duration-200 ${
                          selectedGuests === g
                            ? "bg-pink font-medium text-white"
                            : "bg-cream text-muted-dark hover:bg-cream-dark"
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right - Summary + Form */}
              <div className="flex flex-col justify-between p-6 md:p-8">
                {/* Summary */}
                <div className="mb-6 rounded-2xl bg-bg p-5">
                  <p className="mb-3 font-[family-name:var(--font-heading)] text-xs font-semibold tracking-wider text-muted">
                    TU RESERVA
                  </p>
                  <div className="space-y-2.5 font-[family-name:var(--font-body)] text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted">Fecha</span>
                      <span className="font-medium text-fg">
                        {selectedDay ? `${selectedDay} ${MONTH_NAMES[currentMonth]}` : "---"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">Hora</span>
                      <span className="font-medium text-fg">{selectedTime || "---"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">Personas</span>
                      <span className="font-medium text-fg">{selectedGuests}</span>
                    </div>
                  </div>
                </div>

                {/* Form */}
                <div className="space-y-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-[family-name:var(--font-body)] text-[11px] font-medium text-muted">NOMBRE</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Tu nombre"
                      className="rounded-xl border border-border bg-bg px-4 py-3 font-[family-name:var(--font-body)] text-sm text-fg placeholder:text-muted/50 outline-none transition-colors focus:border-pink/40"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-[family-name:var(--font-body)] text-[11px] font-medium text-muted">TELEFONO</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+54 11 ..."
                      className="rounded-xl border border-border bg-bg px-4 py-3 font-[family-name:var(--font-body)] text-sm text-fg placeholder:text-muted/50 outline-none transition-colors focus:border-pink/40"
                    />
                  </div>
                </div>

                <button
                  className="mt-6 w-full rounded-full bg-fg py-4 font-[family-name:var(--font-heading)] text-sm font-bold text-bg transition-all duration-200 hover:bg-fg/85 active:scale-[0.98] disabled:opacity-30 disabled:cursor-not-allowed"
                  disabled={!selectedDay || !selectedTime || !name}
                >
                  Confirmar reserva
                </button>
                <p className="mt-2 text-center font-[family-name:var(--font-body)] text-[11px] text-muted">
                  Confirmacion por WhatsApp
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
