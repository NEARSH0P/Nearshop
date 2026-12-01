import { IconoLupa } from "@/components/icons";

export default function Hero() {
  return (
    <section id="inicio" className="mx-7 mt-8 flex flex-col items-center text-center">
      <p className="bg-superficie-alta text-primario rounded-full px-3 py-1 text-xs font-semibold">
        ● TU BARRIO, A UN CLIC
      </p>

      <h1 className="mt-3 text-3xl font-bold">
        Encuentra productos y<br />
        negocios cerca de ti
      </h1>

      <p className="text-texto-suave mt-2 text-sm">Compra cerca. Conecta con tu comunidad.</p>

      <form
        role="search"
        className="bg-superficie border-borde focus-within:border-primario mt-4 flex w-full max-w-[412px] items-center gap-2 rounded-md border py-1.5 pr-1.5 pl-3 shadow"
      >
        <IconoLupa className="text-primario size-[18px] shrink-0" />

        <label htmlFor="buscar" className="sr-only">
          Buscar productos o negocios
        </label>
        <input
          id="buscar"
          type="search"
          placeholder="¿Qué estás buscando?"
          className="text-texto placeholder:text-texto-suave min-w-0 flex-1 bg-transparent text-sm outline-none"
        />

        <button
          type="submit"
          className="bg-primario text-fondo hover:bg-primario-claro shrink-0 rounded-sm px-6 py-1.5 text-xs font-semibold"
        >
          Buscar
        </button>
      </form>
    </section>
  );
}
