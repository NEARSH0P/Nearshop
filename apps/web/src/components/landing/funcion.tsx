import { MapPinned, Search, Store } from "lucide-react";

export default function Funcion() {
  return (
    <section id="comofunciona" className="w-full scroll-mt-20 px-4 py-16">
      <div className="mx-auto max-w-6xl">
        {/* Encabezado de la sección */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-semibold md:text-5xl">¿Cómo funciona?</h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="border-borde bg-superficie rounded-lg border p-6">
            <Search className="text-texto-suave size-6 shrink-0" />

            <h3 className="mt-4 text-2xl font-semibold">1. Buscar</h3>
            <p className="text-texto-suave mt-3">
              Escribe el producto que necesitas, como una marca, un repuesto o un medicamento.
            </p>
          </div>

          <div className="border-borde bg-superficie rounded-lg border p-6">
            <MapPinned className="text-texto-suave size-6 shrink-0" />

            <h3 className="mt-4 text-2xl font-semibold">2. Ver en el mapa</h3>
            <p className="text-texto-suave mt-3">
              Mira en el mapa qué comercios cercanos lo tienen, a qué distancia están y su precio.
            </p>
          </div>

          <div className="border-borde bg-superficie rounded-lg border p-6">
            <Store className="text-texto-suave size-6 shrink-0" />

            <h3 className="mt-4 text-2xl font-semibold">3. Ir a la tienda</h3>
            <p className="text-texto-suave mt-3">
              Elige la tienda y ve directo, sabiendo que vas a encontrar lo que buscas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
