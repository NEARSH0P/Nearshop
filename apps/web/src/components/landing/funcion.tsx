import { MapPinned, Search, Store, type LucideIcon } from "lucide-react";

type Paso = { titulo: string; texto: string; icono: LucideIcon };

const pasos: Paso[] = [
  {
    titulo: "Buscar",
    texto: "Escribe el producto que necesitas, como una marca, un repuesto o un medicamento.",
    icono: Search,
  },
  {
    titulo: "Ver en el mapa",
    texto: "Mira qué comercios cercanos lo tienen, a qué distancia están y a qué precio.",
    icono: MapPinned,
  },
  {
    titulo: "Ir a la tienda",
    texto: "Elige la tienda y ve directo, sabiendo que vas a encontrar lo que buscas.",
    icono: Store,
  },
  {
    titulo: "Confirmar",
    texto: "Se debe confirmar la compra antes de proceder.",
    icono: Store,
  },

];

export default function Funcion() {
  return (
    <section id="comofunciona" className="w-full scroll-mt-20 px-7 py-12">
      <div className="mx-auto max-w-6xl">
        <div data-aparecer className="mb-12 text-center">
          <h2 className="text-3xl font-semibold md:text-5xl">¿Cómo funciona?</h2>
        </div>

        <ol data-aparecer="grupo" className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          {pasos.map((paso, i) => (
            <li key={paso.titulo} className="border-borde bg-superficie rounded-lg border p-6">
              <paso.icono aria-hidden="true" className="text-texto-suave size-6" />
              <h3 className="mt-4 text-2xl font-semibold">
                <span className="text-texto-suave tabular-nums">{i + 1}.</span> {paso.titulo}
              </h3>
              <p className="text-texto-suave mt-2">{paso.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
