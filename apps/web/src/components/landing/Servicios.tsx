import { Search, BookMarked, MapPin, MessagesSquare, CreditCard } from "lucide-react";

export default function Servicios() {
  return (
    <section id="servicios" className="w-full scroll-mt-20 px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-semibold md:text-5xl">Servicios</h2>
          <p className="text-texto-suave mt-2">Todo lo que necesitas en un solo lugar</p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="border-borde bg-superficie mb-12 rounded-lg border p-6">
            <Search className="text-texto-suave size-6 shrink-0" />

            <h3 className="mt-4 text-2xl font-semibold">Busqueda</h3>
            <p className="text-texto-suave mt-3">encuemtra el producto que nesecitas</p>
          </div>

          <div className="border-borde bg-superficie mb-12 rounded-lg border p-6">
            <BookMarked className="text-texto-suave size-6 shrink-0" />

            <h3 className="mt-4 text-2xl font-semibold">Catalogo</h3>
            <p className="text-texto-suave mt-3">
              explora las ofertas de cada tienda y compara precios o disponibilidad
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="border-borde bg-superficie rounded-lg border p-6">
            <MapPin className="text-texto-suave size-6 shrink-0" />

            <h3 className="mt-4 text-2xl font-semibold">Mapa</h3>
            <p className="text-texto-suave mt-3">Ubica los negocios en tiempop real</p>
          </div>

          <div className="border-borde bg-superficie rounded-lg border p-6">
            <MessagesSquare className="text-texto-suave size-6 shrink-0" />

            <h3 className="mt-4 text-2xl font-semibold">Reseñas</h3>
            <p className="text-texto-suave mt-3">Comparte y lee opiniones de la comunidad</p>
          </div>

          <div className="border-borde bg-superficie rounded-lg border p-6">
            <CreditCard className="text-texto-suave size-6 shrink-0" />

            <h3 className="mt-4 text-2xl font-semibold">POS</h3>
            <p className="text-texto-suave mt-3">Transacciones de manera sencilla y eficiente</p>
          </div>
        </div>
      </div>
    </section>
  );
}
