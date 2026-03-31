import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Runfla | Cocina de fusion - Buenos Aires",
  description:
    "Restaurante de cocina fusion en Buenos Aires. Sabores del mundo en cada plato. Reserva tu mesa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <div className="grain-overlay" />
        {children}
      </body>
    </html>
  );
}
