import {
  Search,
  BookMarked,
  MapPin,
  MessagesSquare,
  CreditCard,
} from "lucide-react";

export default function SeccionComponente() {
  return (
    <section id="dequetrata" className="w-full scroll-mt-20 px-4 py-16">
      <div className="mx-auto max-w-6xl">
        {/* Encabezado de la sección */}
        <div className="mb-12 gap-4 text-center">
          <h2 className="text-3xl font-semibold md:text-5xl">¿Para quien?</h2>
          <p className="text-texto-suave mt-2">
            Nuestra plataforma conecta a quienes buscan con quienes ofrecen productos y servicios en su comunidad, facilitando la compra y venta local desde la comodidad de
            casa
          </p>
        </div>

        {/* Contenido principal (ejemplo en 2 columnas o tarjetas) */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="border-borde bg-superficie rounded-lg border p-6">
            <Search className="text-texto-suave size-6 shrink-0" />

            <h3 className="mt-4 text-2xl font-semibold">Para clientes</h3>
            <h1 className="text-texto mt-3 text-lg font-semibold">
              ✔️ Encuentra comercios serca
            </h1>
            <p className="text-texto mt-3 text-lg">
              Descubre tiendas y negocios a tu alrededor, compara precios y productos, y elige la mejor opción sin perder tiempo
            </p>
            <h1 className="text-texto mt-3 text-lg font-semibold">
              ✔️ Saber si tienen el producto
            </h1>
            <p className="text-texto mt-3 text-lg">
              Consulta el inventario y disponibilidad antes de salir de casa, evitando viajes innecesarios y asegurando que encuentres lo que buscas
            </p>
            <h1 className="text-texto mt-3 text-lg font-semibold">
              ✔️ Ahorra tiempo y dinero
            </h1>
            <p className="text-texto mt-3 text-lg">
                Compara precios y encuentra ofertas locales, optimizando tus compras y maximizando tu presupuesto   
            </p>
          </div>

          <div className="border-borde bg-superficie rounded-lg border p-6">
            <BookMarked className="text-texto-suave size-6 shrink-0" />

            <h3 className="mt-4 text-2xl font-semibold">Para comercios</h3>
            
            <h1 className="text-texto mt-3 text-lg font-semibold">
               Mas visivilidad
            </h1>
            <p className="text-texto mt-3 text-lg">
              llega a más clientes potenciales en tu área, aumentando tus ventas y fortaleciendo tu presencia en la comunidad
            </p>
            <h1 className="text-texto mt-3 text-lg font-semibold">
              ✔️ Catalogo en linea
            </h1>
            <p className="text-texto mt-3 text-lg">
              Muestra tus productos y servicios en línea, permitiendo a los clientes explorar tu oferta antes de visitar tu tienda
            </p>
            <h1 className="text-texto mt-3 text-lg font-semibold">
              ✔️ POS
            </h1>
            <p className="text-texto mt-3 text-lg">
                gestiona tus ventas de manera sencilla y eficiente   
            </p>
          </div>
        </div>

        {/* Encabezado de la sección */}
        <div className="mt-19 mb-12 gap-4 text-center">
          <h2 className="text-3xl font-semibold md:text-5xl">Funcionalidades</h2>
          <p className="text-texto-suave mt-2">
            Todo lo que nesecitas en un solo lugar
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="mb-12 border-borde bg-superficie rounded-lg border p-6">
            <Search className="text-texto-suave size-6 shrink-0" />

            <h3 className="mt-4 text-2xl font-semibold">Busqueda</h3>
            <p className="text-texto-suave mt-3">
              encuemtra el producto que nesecitas
            </p>
          </div>

          <div className=" mb-12 border-borde bg-superficie rounded-lg border p-6">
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
            <p className="text-texto-suave mt-3">
              Ubica los negocios en tiempop real
            </p>
          </div>

          <div className="border-borde bg-superficie rounded-lg border p-6">
            <MessagesSquare className="text-texto-suave size-6 shrink-0" />

            <h3 className="mt-4 text-2xl font-semibold">Reseñas</h3>
            <p className="text-texto-suave mt-3">
              Comparte y lee opiniones de la comunidad
            </p>
          </div>

          <div className="border-borde bg-superficie rounded-lg border p-6">
            <CreditCard className="text-texto-suave size-6 shrink-0" />

            <h3 className="mt-4 text-2xl font-semibold">POS</h3>
            <p className="text-texto-suave mt-3">
              Transacciones de manera sencilla y eficiente
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
