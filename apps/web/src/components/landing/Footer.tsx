  import {
  ArrowRight,
  Camera,
  Globe2,
  Mail,
  MapPin,
  UsersRound,
} from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer
      id="contacto"
      className="bg-fondo text-texto-suave"
    >
      <div className="mx-auto max-w-6xl px-7 pt-14">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div className="pt-4">
            <h2 className="text-3xl font-semibold text-texto">Contacto</h2>

            <p className="mt-4 max-w-md text-base text-balance md:text-lg">
              Cuéntanos qué necesitas. Estamos aquí para ayudarte a conectar
              con el comercio local.
            </p>

            <div className="mt-10 flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <MapPin
                  aria-hidden="true"
                  className="size-6 shrink-0 text-primario-claro"
                />
                <span className="text-texto">Bogotá, Colombia</span>
              </div>

              <div className="flex items-center gap-4">
                <Mail
                  aria-hidden="true"
                  className="size-6 shrink-0 text-primario-claro"
                />
                <a
                  href="mailto:info@nearshop.com"
                  className="hover:text-texto hover:underline"
                >
                  Escríbenos a info@nearshop.com
                </a>
              </div>
            </div>
          </div>

          <form
            action="mailto:info@nearshop.com?subject=Contacto%20desde%20NearShop"
            method="post"
            encType="text/plain"
            className="bg-superficie border-borde flex flex-col gap-4 rounded-lg border p-5 md:p-7"
          >
            <div>
              <label htmlFor="contacto-nombre" className="mb-2 block text-sm">
                Nombre
              </label>
              <input
                id="contacto-nombre"
                name="Nombre"
                type="text"
                autoComplete="name"
                placeholder="Tu nombre"
                required
                className="bg-superficie-alta border-borde placeholder:text-texto-suave focus:border-primario w-full rounded-md border px-4 py-3 text-texto outline-none transition-colors"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contacto-email" className="mb-2 block text-sm">
                  Correo electrónico
                </label>
                <input
                  id="contacto-email"
                  name="Correo"
                  type="email"
                  autoComplete="email"
                  placeholder="tu@correo.com"
                  required
                  className="bg-superficie-alta border-borde placeholder:text-texto-suave focus:border-primario w-full rounded-md border px-4 py-3 text-texto outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contacto-telefono" className="mb-2 block text-sm">
                  Teléfono
                </label>
                <input
                  id="contacto-telefono"
                  name="Teléfono"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Tu número"
                  className="bg-superficie-alta border-borde placeholder:text-texto-suave focus:border-primario w-full rounded-md border px-4 py-3 text-texto outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contacto-mensaje" className="mb-2 block text-sm">
                Mensaje
              </label>
              <textarea
                id="contacto-mensaje"
                name="Mensaje"
                rows={4}
                placeholder="¿En qué podemos ayudarte?"
                required
                className="bg-superficie-alta border-borde placeholder:text-texto-suave focus:border-primario w-full resize-y rounded-md border px-4 py-3 text-texto outline-none transition-colors"
              />
            </div>

            <button
              type="submit"
              className="bg-primario text-fondo hover:bg-primario-claro mt-1 flex items-center justify-center gap-3 rounded-md px-5 py-3 font-semibold transition-colors"
            >
              {/* Enviar mensaje */}
              <ArrowRight aria-hidden="true" className="size-5" />
            </button>
          </form>
        </div>

        <div className="border-borde mt-12 flex flex-col gap-5 border-t py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">
            © 2026 NearShop · Todos los derechos reservados.
          </p>

          <nav aria-label="Redes sociales" className="flex items-center gap-5">
            <a
              href="https://www.instagram.com/"
              aria-label="Instagram"
              className="hover:text-primario-claro transition-colors"
            >
              <Camera aria-hidden="true" className="size-6" />
            </a>
            <a
              href="https://www.facebook.com/"
              aria-label="Facebook"
              className="hover:text-primario-claro transition-colors"
            >
              <UsersRound aria-hidden="true" className="size-6" />
            </a>
            <Link
              href="/"
              aria-label="Sitio web de NearShop"
              className="hover:text-primario-claro transition-colors"
            >
              <Globe2 aria-hidden="true" className="size-6" />
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}