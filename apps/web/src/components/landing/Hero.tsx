import Image from "next/image";
import { IconoLupa } from "@/components/icons";

export default function Hero() {
  return (
    // -mt-20 sube la sección detrás del Navbar (que es sticky); isolate crea una capa propia para los -z-10
    // pb grande: deja ver la tienda debajo del buscador antes de que la foto se funda con la siguiente sección
    <section
      id="inicio"
      className="relative isolate -mt-20 flex min-h-[600px] flex-col items-center overflow-hidden px-7 pt-36 pb-32 md:min-h-[680px] md:pt-44 md:pb-36"
    >
      {/* La foto ocupa toda la sección, detrás del título y del buscador */}
      <Image
        src="/hero-tienda.jpg"
        alt="Tienda de barrio iluminada de noche, con estantes llenos y una moto de domicilios en la puerta"
        fill
        preload
        sizes="100vw"
        className="-z-10 object-cover object-[center_65%]"
      />
      {/* Oscurecido: fuerte arriba (donde va el texto), suave en el medio (donde se ve la tienda)
          y otra vez fondo abajo, para que se funda con la sección de Servicios */}
      <div
        aria-hidden="true"
        className="from-fondo/85 via-fondo/45 to-fondo absolute inset-0 -z-10 bg-linear-to-b via-55%"
      />

      <div className="flex w-full max-w-6xl flex-col items-center text-center">
        <p className="text-primario flex items-center gap-2 text-sm font-semibold">
          <span aria-hidden="true" className="bg-primario size-1.5 rounded-full" />
          Tu barrio, a un clic
        </p>

        <h1 className="mt-3 max-w-2xl text-3xl font-semibold text-balance md:text-5xl md:tracking-tight">
          Encuentra productos y negocios cerca de ti
        </h1>

        <p className="text-texto mt-3 text-base text-balance md:text-lg">
          Compra cerca. Conecta con tu comunidad.
        </p>

        <form
          role="search"
          className="bg-superficie border-borde focus-within:border-primario mt-8 flex w-full max-w-md items-center gap-2 rounded-md border py-1.5 pr-1.5 pl-4 shadow-lg shadow-black/40 transition-colors md:max-w-2xl"
        >
          <IconoLupa className="text-texto-suave size-4.5 shrink-0" />

          <label htmlFor="buscar" className="sr-only">
            Buscar productos o negocios
          </label>
          <input
            id="buscar"
            type="search"
            placeholder="Productos o tiendas"
            className="text-texto placeholder:text-texto-suave min-w-0 flex-1 bg-transparent text-base outline-none"
          />

          <button
            type="submit"
            className="bg-primario text-fondo hover:bg-primario-claro focus-visible:outline-primario shrink-0 rounded-sm px-5 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Buscar
          </button>
        </form>
      </div>

      <p className="text-texto-suave absolute right-7 bottom-4 text-xs">
        Foto:{" "}
        <a
          href="https://unsplash.com/es/fotos/tienda-de-conveniencia-con-dosel-de-neon-brillante-koJraw520ZU"
          className="hover:text-texto focus-visible:outline-primario rounded-sm underline focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Luis Pérez en Unsplash
        </a>
      </p>
    </section>
  );
}
