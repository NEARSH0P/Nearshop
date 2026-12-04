import { ArrowRight, Mail, MapPin } from "lucide-react";
import { IconoFacebook, IconoInstagram } from "@/components/icons";

const estiloRed =
  "hover:text-texto focus-visible:outline-primario rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4";

export default function Footer() {
  return (
    <footer id="contacto" className="bg-fondo text-texto-suave">
      <div className="mx-auto max-w-6xl px-7 pt-12">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div className="pt-4">
            <h2 className="text-texto text-3xl font-semibold md:text-5xl">Contacto</h2>

            <p className="mt-4 max-w-md text-base text-balance md:text-lg">
              Cuéntanos qué necesitas. Estamos aquí para ayudarte a conectar con el comercio local.
            </p>

            <div className="mt-10 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <MapPin aria-hidden="true" className="size-6 shrink-0" />
                <span className="text-texto">Bogotá, Colombia</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail aria-hidden="true" className="size-6 shrink-0" />
                <a
                  href="mailto:info@nearshop.com"
                  className="hover:text-texto focus-visible:outline-primario rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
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
                className="bg-superficie-alta border-borde placeholder:text-texto-suave focus:border-primario text-texto w-full rounded-md border px-4 py-3 transition-colors outline-none"
              />
            </div>

            {/* En tableta el formulario ocupa media pantalla: ahí los campos van uno debajo del otro */}
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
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
                  className="bg-superficie-alta border-borde placeholder:text-texto-suave focus:border-primario text-texto w-full rounded-md border px-4 py-3 transition-colors outline-none"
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
                  className="bg-superficie-alta border-borde placeholder:text-texto-suave focus:border-primario text-texto w-full rounded-md border px-4 py-3 transition-colors outline-none"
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
                className="bg-superficie-alta border-borde placeholder:text-texto-suave focus:border-primario text-texto w-full resize-y rounded-md border px-4 py-3 transition-colors outline-none"
              />
            </div>

            <button
              type="submit"
              className="bg-primario text-fondo hover:bg-primario-claro focus-visible:outline-primario mt-1 flex items-center justify-center gap-2 rounded-md px-5 py-3 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Enviar mensaje
              <ArrowRight aria-hidden="true" className="size-5" />
            </button>
          </form>
        </div>

        <div className="border-borde mt-12 flex flex-col gap-5 border-t py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">© 2026 NearShop · Del barrio, para ti</p>

          <nav aria-label="Redes sociales" className="flex items-center gap-5">
            <a href="https://www.instagram.com/" aria-label="Instagram" className={estiloRed}>
              <IconoInstagram className="size-6" />
            </a>
            <a href="https://www.facebook.com/" aria-label="Facebook" className={estiloRed}>
              <IconoFacebook className="size-6" />
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
