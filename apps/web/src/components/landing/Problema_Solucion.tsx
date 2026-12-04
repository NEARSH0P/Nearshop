import { CircleCheck, TriangleAlert } from "lucide-react";

export default function Problema_Solucion() {
  return (
    <section id="problemasolucion" className="w-full scroll-mt-20 px-7 py-12">
      <div className="mx-auto max-w-6xl">
        <div data-aparecer className="mb-12 text-center">
          <h2 className="text-3xl font-semibold md:text-5xl">El problema y la solución</h2>
          <p className="text-texto-suave mx-auto mt-2 max-w-2xl text-balance">
            NearShop te dice qué tienda cerca de ti tiene lo que buscas, antes de que salgas de casa
          </p>
        </div>

        <div data-aparecer="grupo" className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="border-borde bg-superficie rounded-lg border p-6">
            <TriangleAlert aria-hidden="true" className="text-texto-suave size-6" />
            <h3 className="mt-4 text-2xl font-semibold">El problema</h3>
            <p className="mt-2 text-lg">
              Sales a buscar un producto sin saber qué tienda lo tiene ni a qué precio.
            </p>
            <p className="text-texto-suave mt-2">
              Terminas recorriendo varios locales, preguntando en cada uno y perdiendo tiempo.
            </p>
          </div>

          <div className="border-borde bg-superficie rounded-lg border p-6">
            <CircleCheck aria-hidden="true" className="text-texto-suave size-6" />
            <h3 className="mt-4 text-2xl font-semibold">La solución</h3>
            <p className="mt-2 text-lg">
              Buscas el producto y ves en el mapa los comercios cercanos que lo venden.
            </p>
            <p className="text-texto-suave mt-2">
              Comparas precio y distancia, y vas directo a la tienda que más te conviene.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
