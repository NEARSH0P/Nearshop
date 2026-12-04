import {
  BookOpen,
  CreditCard,
  MapPin,
  MessagesSquare,
  Search,
  type LucideIcon,
} from "lucide-react";

type Servicio = { titulo: string; texto: string; icono: LucideIcon };

const principales: Servicio[] = [
  { titulo: "Búsqueda", texto: "Encuentra el producto que necesitas", icono: Search },
  {
    titulo: "Catálogo",
    texto: "Explora las ofertas de cada tienda y compara precios y disponibilidad",
    icono: BookOpen,
  },
];

const extras: Servicio[] = [
  { titulo: "Mapa", texto: "Ubica los negocios cercanos en el mapa", icono: MapPin },
  { titulo: "Reseñas", texto: "Comparte y lee opiniones de la comunidad", icono: MessagesSquare },
  { titulo: "POS", texto: "Registra las ventas de tu tienda de forma sencilla", icono: CreditCard },
];

function Tarjeta({ servicio }: { servicio: Servicio }) {
  return (
    <li className="border-borde bg-superficie rounded-lg border p-6">
      <servicio.icono aria-hidden="true" className="text-texto-suave size-6" />
      <h3 className="mt-4 text-2xl font-semibold">{servicio.titulo}</h3>
      <p className="text-texto-suave mt-2">{servicio.texto}</p>
    </li>
  );
}

export default function Servicios() {
  return (
    <section id="servicios" className="w-full scroll-mt-20 px-7 py-12">
      <div className="mx-auto max-w-6xl">
        <div data-aparecer className="mb-12 text-center">
          <h2 className="text-3xl font-semibold md:text-5xl">Servicios</h2>
          <p className="text-texto-suave mt-2">Todo lo que necesitas en un solo lugar</p>
        </div>

        <div className="flex flex-col gap-8">
          <ul data-aparecer="grupo" className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {principales.map((servicio) => (
              <Tarjeta key={servicio.titulo} servicio={servicio} />
            ))}
          </ul>
          <ul data-aparecer="grupo" className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {extras.map((servicio) => (
              <Tarjeta key={servicio.titulo} servicio={servicio} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
