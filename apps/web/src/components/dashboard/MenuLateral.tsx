"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Rol } from "@/lib/mock/usuarios";

type Enlace = { href: string; texto: string };

//Aqui se agregan los enlaces de cada dashboard segun el rol del usuario
const menus: Record<Rol, Enlace[]> = {
  admin: [{ href: "/admin", texto: "Inicio" }],
  cliente: [{ href: "/cliente", texto: "Inicio" }],
  empresa: [{ href: "/empresa", texto: "Inicio" }],
};

function EnlacesMenu({ rol, alNavegar }: { rol: Rol; alNavegar?: () => void }) {
  const ruta = usePathname();
  return (
    <ul className="flex flex-col gap-1">
      {menus[rol].map((enlace) => {
        const activo = ruta === enlace.href;
        return (
          <li key={enlace.href}>
            <Link
              href={enlace.href}
              onClick={alNavegar}
              aria-current={activo ? "page" : undefined}
              className={`focus-visible:outline-primario block rounded-md px-3 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                activo
                  ? "bg-superficie-alta text-texto font-semibold"
                  : "text-texto-suave hover:bg-superficie-alta hover:text-texto"
              }`}
            >
              {enlace.texto}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function MenuEscritorio({ rol }: { rol: Rol }) {
  return (
    <aside className="border-borde bg-superficie hidden w-60 shrink-0 border-r p-4 lg:block">
      <nav aria-label="Menú del panel">
        <EnlacesMenu rol={rol} />
      </nav>
    </aside>
  );
}

export function MenuMovil({ rol }: { rol: Rol }) {
  const [abierto, setAbierto] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setAbierto(true)}
        aria-expanded={abierto}
        aria-controls="menu-panel"
        aria-label="Abrir menú"
        className="text-texto focus-visible:outline-primario -ml-1 rounded-sm p-1 focus-visible:outline-2 lg:hidden"
      >
        <Menu className="size-6" />
      </button>

      {abierto && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            aria-hidden="true"
            onClick={() => setAbierto(false)}
            className="bg-fondo/70 absolute inset-0"
          />
          <nav
            id="menu-panel"
            aria-label="Menú del panel"
            className="bg-superficie border-borde absolute inset-y-0 left-0 flex w-64 flex-col gap-4 border-r p-4"
          >
            <button
              type="button"
              onClick={() => setAbierto(false)}
              aria-label="Cerrar menú"
              className="text-texto focus-visible:outline-primario self-end rounded-sm p-1 focus-visible:outline-2"
            >
              <X className="size-6" />
            </button>
            <EnlacesMenu rol={rol} alNavegar={() => setAbierto(false)} />
          </nav>
        </div>
      )}
    </>
  );
}
