import { IconoTienda } from "@/components/icons";
import Link from "next/link";

const enlaces = [
  { href: "#servicios", texto: "Servicios" },
  { href: "#dequetrata", texto: "De qué trata" },
  { href: "#eligenos", texto: "Por qué elegirnos" },
  { href: "#suscripciones", texto: "Suscripciones" },
  { href: "#contacto", texto: "Contacto" },
];

export default function Navbar() {
      return (
    <nav className="mx-7 mt-5">
      <div className="bg-superficie border-borde flex items-center justify-between rounded-md border px-3 py-2.5">
        {/* Hijo 1 de la barra: el logo (va a la izquierda) */}
        <span className="flex items-center gap-1.5">
          <IconoTienda className="text-primario size-5" />
          <span className="text-base font-bold">NearShop</span>
        </span>

        {/* Hijo 2 de la barra: enlaces + botones (va a la derecha) */}
        <div className="flex items-center gap-6">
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
      </div>
    </nav>
  );
}   
