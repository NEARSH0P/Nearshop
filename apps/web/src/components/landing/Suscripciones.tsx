import Link from "next/link";
import { Check } from "lucide-react";

type Plan = {
  nombre: string;
  precio: string;
  periodo: string;
  ventajas: string[];
  accion: string;
  destacado?: boolean;
};

const planes: Plan[] = [
  {
    nombre: "Básico",
    precio: "$0",
    periodo: "Para empezar",
    ventajas: ["1 tienda", "Catálogo esencial", "Stock limitado"],
    accion: "Empezar gratis",
  },
  {
    nombre: "Plus",
    precio: "$14.900",
    periodo: "Al mes",
    ventajas: ["1 tienda", "Catálogo extendido", "Stock ilimitado", "Apoyo local"],
    accion: "Elegir Plus",
    destacado: true,
  },
  {
    nombre: "Comercio",
    precio: "$49.900",
    periodo: "Al mes",
    ventajas: ["3 tiendas", "Catálogo avanzado", "Stock ilimitado", "Descuentos reales"],
    accion: "Elegir Comercio",
  },
];

const estiloBoton =
  "focus-visible:outline-primario mt-8 block rounded-md px-4 py-3 text-center font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";

export default function Suscripciones() {
  return (
    <section id="suscripciones" className="w-full scroll-mt-20 px-7 py-12">
      <div className="mx-auto max-w-6xl">
        <div data-aparecer className="mb-12 text-center">
          <h2 className="text-3xl font-semibold md:text-5xl">Suscripciones</h2>
          <p className="text-texto-suave mx-auto mt-2 max-w-xl text-balance">
            Planes para comercios que quieren crecer. Compara y encuentra el ideal para tu negocio.
          </p>
        </div>

        <ul data-aparecer="grupo" className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {planes.map((plan) => (
            <li
              key={plan.nombre}
              className={`bg-superficie flex flex-col rounded-lg border p-6 ${
                plan.destacado ? "border-primario" : "border-borde"
              }`}
            >
              <h3 className={`text-2xl font-semibold ${plan.destacado ? "text-primario" : ""}`}>
                {plan.nombre}
              </h3>
              <p className="mt-2 text-3xl font-semibold tabular-nums">{plan.precio}</p>
              <p className="text-texto-suave text-sm">{plan.periodo}</p>

              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {plan.ventajas.map((ventaja) => (
                  <li key={ventaja} className="text-texto-suave flex items-center gap-2">
                    <Check aria-hidden="true" className="size-4 shrink-0" />
                    {ventaja}
                  </li>
                ))}
              </ul>

              <Link
                href="/registro"
                className={`${estiloBoton} ${
                  plan.destacado
                    ? "bg-primario text-fondo hover:bg-primario-claro"
                    : "border-borde hover:bg-superficie-alta border"
                }`}
              >
                {plan.accion}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
