"use client";
import { IconoTienda } from "@/components/icons";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const enlaces = [
  { href: "#servicios", texto: "Servicios" },
  { href: "#comofunciona", texto: "Como funciona" },
  { href: "#eligenos", texto: "Por qué elegirnos" },
  { href: "#ProblemaSolucion", texto: "Problema y solución" },
  { href: "#suscripciones", texto: "Suscripciones" },
  { href: "#contacto", texto: "Contacto" },
];

const estiloEnlace =
  "text-texto-suave hover:text-texto focus-visible:outline-primario block rounded-sm text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 whitespace-nowrap";

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  return (
    <nav
      className="sticky top-4 z-50 mx-auto mt-4 w-full max-w-6xl px-7"
      onKeyDown={(e) => {
        if (e.key === "Escape") setAbierto(false);
      }}
    >
      <div className="bg-superficie border-borde flex items-center justify-between rounded-md border px-4 py-2.5">
        {/* Hijo 1 de la barra: el logo (va a la izquierda) */}
        <Link
          href="/"
          className="focus-visible:outline-primario flex items-center gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <IconoTienda className="text-primario size-6" />
          <span className="text-lg font-semibold">NearShop</span>
        </Link>

        {/* Hijo 2 de la barra: enlaces + botones (va a la derecha) */}
        <div className="hidden items-center gap-6 xl:flex">
          <ul className="flex gap-6">
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <a href={enlace.href} className={estiloEnlace}>
                  {enlace.texto}
                </a>
              </li>
            ))}
          </ul>

          <span aria-hidden="true" className="bg-borde h-5 w-px" />

          <div className="flex items-center gap-3">
            <Link href="/login" className={estiloEnlace}>
              Iniciar sesión
            </Link>
            <Link
              href="/registro"
              className="bg-primario text-fondo hover:bg-primario-claro focus-visible:outline-primario rounded-sm px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Registrarse
            </Link>
          </div>
        </div>

        {/* Hijo 3 de la barra: botón hamburguesa (va a la derecha) */}
        <button
          type="button"
          onClick={() => setAbierto(!abierto)}
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          className="text-texto focus-visible:outline-primario -mr-1 rounded-sm p-1 focus-visible:outline-2 xl:hidden"
        >
          {abierto ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
      {abierto && (
        <div
          id="menu-movil"
          className="bg-superficie border-borde mt-2 rounded-md border p-4 xl:hidden"
        >
          <ul className="flex flex-col gap-3">
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <a onClick={() => setAbierto(false)} href={enlace.href} className={estiloEnlace}>
                  {enlace.texto}
                </a>
              </li>
            ))}
          </ul>

          <div className="border-borde mt-4 flex flex-col gap-3 border-t pt-4">
            <Link onClick={() => setAbierto(false)} href="/login" className={estiloEnlace}>
              Iniciar sesión
            </Link>
            <Link
              onClick={() => setAbierto(false)}
              href="/registro"
              className="bg-primario text-fondo hover:bg-primario-claro focus-visible:outline-primario rounded-sm px-4 py-2 text-center text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Registrarse
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
