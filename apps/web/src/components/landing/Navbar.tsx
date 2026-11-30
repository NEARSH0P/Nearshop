"use client";
import { IconoTienda } from "@/components/icons";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const enlaces = [
  { href: "#servicios", texto: "Servicios" },
  { href: "#dequetrata", texto: "De qué trata" },
  { href: "#eligenos", texto: "Por qué elegirnos" },
  { href: "#suscripciones", texto: "Suscripciones" },
  { href: "#contacto", texto: "Contacto" },
];

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  return (
    <nav
      className="mx-7 mt-5"
      onKeyDown={(e) => {
        if (e.key === "Escape") setAbierto(false);
      }}
    >
      <div className="bg-superficie border-borde flex items-center justify-between rounded-md border px-3 py-2.5">
        {/* Hijo 1 de la barra: el logo (va a la izquierda) */}
        <span className="flex items-center gap-1.5">
          <IconoTienda className="text-primario size-5" />
          <span className="text-base font-bold">NearShop</span>
        </span>

        {/* Hijo 2 de la barra: enlaces + botones (va a la derecha) */}
        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex gap-6">
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <a href={enlace.href} className="text-texto-suave hover:text-texto text-sm">
                  {enlace.texto}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <Link href="/login" className="text-texto-suave hover:text-texto text-sm">
              Iniciar sesión
            </Link>
            <Link
              href="/registro"
              className="bg-primario text-fondo hover:bg-primario-claro rounded-sm px-4 py-1.5 text-xs font-semibold"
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
          className="text-texto md:hidden"
        >
          {abierto ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
      {abierto && (
        <div
          id="menu-movil"
          className="bg-superficie border-borde mt-2 rounded-md border p-4 md:hidden"
        >
          <ul className="flex flex-col gap-3">
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <a
                  onClick={() => setAbierto(false)}
                  href={enlace.href}
                  className="text-texto-suave hover:text-texto text-sm"
                >
                  {enlace.texto}
                </a>
              </li>
            ))}
          </ul>

          <div className="border-borde mt-4 flex flex-col gap-3 border-t pt-4">
            <Link
              onClick={() => setAbierto(false)}
              href="/login"
              className="text-texto-suave hover:text-texto text-sm"
            >
              Iniciar sesión
            </Link>
            <Link
              onClick={() => setAbierto(false)}
              href="/registro"
              className="bg-primario text-fondo hover:bg-primario-claro rounded-sm px-4 py-2 text-center text-xs font-semibold"
            >
              Registrarse
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
