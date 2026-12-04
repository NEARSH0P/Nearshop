import { CircleCheck, TriangleAlert } from "lucide-react";

export default function Problema_Solucion() {
  return (
    <section id="ProblemaSolucion" className="w-full scroll-mt-20 px-4 py-16">
      <div className="mx-auto max-w-6xl">
        {/* Encabezado de la sección */}
        <div className="mb-12 gap-4 text-center">
          <h2 className="text-3xl font-semibold md:text-5xl">El problema y la solución</h2>
          <p className="text-texto-suave mt-2">
            NearShop te dice qué tienda cerca de ti tiene lo que buscas, antes de que salgas de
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
      </div>
    </section>
  );
}
