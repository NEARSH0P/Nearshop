import { Check, Store, User, type LucideIcon } from "lucide-react";

type Ventaja = { titulo: string; texto: string };
type Publico = { titulo: string; icono: LucideIcon; ventajas: Ventaja[] };

const publicos: Publico[] = [
  {
    titulo: "Para clientes",
    icono: User,
    ventajas: [
      {
        titulo: "Encuentra comercios cerca",
        texto:
          "Descubre tiendas y negocios a tu alrededor, compara precios y productos, y elige la mejor opción sin perder tiempo.",
      },
      {
        titulo: "Saber si tienen el producto",
        texto:
          "Consulta el inventario antes de salir de casa, sin viajes innecesarios y con la seguridad de encontrar lo que buscas.",
      },
      {
        titulo: "Ahorra tiempo y dinero",
        texto: "Compara precios y encuentra ofertas locales para que tu presupuesto rinda más.",
      },
    ],
  },
  {
    titulo: "Para comercios",
    icono: Store,
    ventajas: [
      {
        titulo: "Más visibilidad",
        texto:
          "Llega a más clientes de tu zona, aumenta tus ventas y fortalece tu presencia en la comunidad.",
      },
      {
        titulo: "Catálogo en línea",
        texto:
          "Muestra tus productos y servicios en línea para que los clientes conozcan tu oferta antes de visitarte.",
      },
      {
        titulo: "POS",
        texto: "Gestiona tus ventas de manera sencilla.",
      },
    ],
  },
];

export default function SeccionParaQuien() {
  return (
    <section id="paraquien" className="w-full scroll-mt-20 px-7 py-12">
      <div className="mx-auto max-w-6xl">
        <div data-aparecer className="mb-12 text-center">
          <h2 className="text-3xl font-semibold md:text-5xl">¿Para quién?</h2>
          <p className="text-texto-suave mx-auto mt-2 max-w-2xl text-balance">
            NearShop conecta a quienes buscan con quienes ofrecen productos y servicios en su
            comunidad
          </p>
        </div>

        <div data-aparecer="grupo" className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {publicos.map((publico) => (
            <div key={publico.titulo} className="border-borde bg-superficie rounded-lg border p-6">
              <publico.icono aria-hidden="true" className="text-texto-suave size-6" />
              <h3 className="mt-4 text-2xl font-semibold">{publico.titulo}</h3>

              <ul className="mt-6 flex flex-col gap-5">
                {publico.ventajas.map((ventaja) => (
                  <li key={ventaja.titulo} className="flex gap-3">
                    <Check aria-hidden="true" className="text-texto-suave mt-0.5 size-5 shrink-0" />
                    <div>
                      <p className="font-semibold">{ventaja.titulo}</p>
                      <p className="text-texto-suave mt-1">{ventaja.texto}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
