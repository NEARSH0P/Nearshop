import { IconoLupa } from "@/components/icons";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="mx-auto mt-12 flex w-full max-w-6xl flex-col items-center px-7 text-center md:mt-28"
    >
      <p className="text-primario flex items-center gap-2 text-sm font-semibold">
        <span aria-hidden="true" className="bg-primario size-1.5 rounded-full" />
        Tu barrio, a un clic
      </p>

      <h1 className="mt-3 max-w-2xl text-3xl font-semibold text-balance md:text-5xl md:tracking-tight">
        Encuentra productos y negocios cerca de ti
      </h1>

      <p className="text-texto-suave mt-3 text-base text-balance md:text-lg">
        Compra cerca. Conecta con tu comunidad.
      </p>

      <form
        role="search"
        className="bg-superficie border-borde focus-within:border-primario mt-8 flex w-full max-w-md items-center gap-2 rounded-md border py-1.5 pr-1.5 pl-4 transition-colors md:max-w-2xl"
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
    </section>
  );
}
