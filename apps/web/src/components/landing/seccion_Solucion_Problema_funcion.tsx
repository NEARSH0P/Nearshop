import { CircleCheck, MapPinned, Search, Store, TriangleAlert } from "lucide-react";

export default function SeccionComponente() {
  return (
    <section id="dequetrata" className="w-full scroll-mt-20 px-4 py-16">
      <div className="mx-auto max-w-6xl">
        {/* Encabezado de la sección */}
        <div className="mb-12 gap-4 text-center">
          <h2 className="text-3xl font-semibold md:text-5xl">El problema y la solución</h2>
          <p className="text-texto-suave mt-2">
            Nearshop te dice qué tienda cerca de ti tiene lo que buscas, antes de que salgas de
            casa.
          </p>
        </div>

        {/* Contenido principal (ejemplo en 2 columnas o tarjetas) */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="border-borde bg-superficie rounded-lg border p-6">
            <TriangleAlert className="text-texto-suave size-6 shrink-0" />

            <h3 className="mt-4 text-2xl font-semibold">El problema</h3>
            <p className="text-texto mt-3 text-lg">
              Sales a buscar un producto sin saber qué tienda lo tiene ni a qué precio.
            </p>
            <p className="text-texto-suave mt-3">
              Terminas recorriendo varios locales, preguntando en cada uno y perdiendo tiempo.
            </p>
          </div>

          <div className="border-borde bg-superficie rounded-lg border p-6">
            <CircleCheck className="text-texto-suave size-6 shrink-0" />

            <h3 className="mt-4 text-2xl font-semibold">La solución</h3>
            <p className="text-texto mt-3 text-lg">
              Buscas el producto y ves en el mapa los comercios cercanos que lo venden.
            </p>
            <p className="text-texto-suave mt-3">
              Comparas precio y distancia, y vas directo a la tienda que más te conviene.
            </p>
          </div>
        </div>

        {/* Encabezado de la sección */}
        <div className="mt-19 mb-12 gap-4 text-center">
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
