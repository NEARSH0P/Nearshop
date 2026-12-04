import { BadgePercent, Clock, Heart, ShieldCheck, type LucideIcon } from "lucide-react";

type Razon = { titulo: string; texto: string; icono: LucideIcon };

const razones: Razon[] = [
  {
    titulo: "Ahorro de tiempo",
    texto: "Todo lo que necesitas, sin ir de tienda en tienda.",
    icono: Clock,
  },
  {
    titulo: "Apoyo local",
    texto: "Cada compra impulsa negocios de tu barrio.",
    icono: Heart,
  },
  {
    titulo: "Stock verificado",
    texto: "Disponibilidad clara antes de comprar.",
    icono: ShieldCheck,
  },
  {
    titulo: "Descuentos reales",
    texto: "Ofertas cercanas para comprar mejor.",
    icono: BadgePercent,
  },
];

export default function PorQueElegirnos() {
  return (
    <section id="eligenos" className="w-full scroll-mt-20 px-7 py-12">
      <div className="mx-auto max-w-6xl">
        <div data-aparecer className="mb-12 text-center">
          <h2 className="text-3xl font-semibold md:text-5xl">Por qué elegirnos</h2>
        </div>

        <ul data-aparecer="grupo" className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {razones.map((razon) => (
            <li key={razon.titulo} className="border-borde bg-superficie rounded-lg border p-6">
              <razon.icono aria-hidden="true" className="text-texto-suave size-6" />
              <h3 className="mt-4 text-2xl font-semibold">{razon.titulo}</h3>
              <p className="text-texto-suave mt-2">{razon.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
