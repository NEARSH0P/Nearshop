import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nearshop-eta.vercel.app"),
  title: {
    default: "Nearshop | Encuentra comercios cercanos",
    template: "%s | Nearshop",
  },
  description:
    "Encuentra comercios cercanos que tienen el producto que buscas.",
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // motion-safe:scroll-smooth: los enlaces del menú (#servicios...) deslizan en vez de saltar,
    // salvo si el usuario pidió reducir movimiento. data-scroll-behavior hace que Next no deslice
    // al cambiar de página (ir a /login debe ser instantáneo)
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${inter.variable} h-full antialiased motion-safe:scroll-smooth`}
    >
      <body className="bg-fondo text-texto flex min-h-full flex-col">{children}</body>
    </html>
  );
}
