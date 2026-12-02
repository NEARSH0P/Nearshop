import { TriangleAlert } from "lucide-react";
import { CircleCheck } from "lucide-react";
import { Search } from "lucide-react";
import { MapPinned } from "lucide-react";
import { Store } from "lucide-react";
import { IconWalk } from "@tabler/icons-react";
import { Button } from "../ui/Button";


export default function SeccionComponente() {
  return (
    <section className="w-full py-16 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Encabezado de la sección */}
        <div className="text-center mb-12 gap-4">
          <h2 className="text-3xl font-bold md:text-5xl">El problema y la solución</h2>
          <p className="mt-2 text-gray-600 text-texto-suave">
            Aquí puedes describir brevemente el problema que estás resolviendo y cómo tu solución lo aborda.
          </p>
        </div>

        {/* Contenido principal (ejemplo en 2 columnas o tarjetas) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 rounded-xl border">
            
            <TriangleAlert className="shrink-0 md:w-230 md:h-15" />

            <h3 className="text-3xl font-semibold">El problema</h3>
            <h3 className="mt-6 text-2xl font-semibold">
                busca sin saber si el producto que buscas esta disponible en el local, y si lo esta, no sabes si el precio es el mejor, y si no lo esta, no sabes donde mas buscarlo
            </h3>
            <p className="mt-6 text-1xl text-gray-600 text-texto-suave">
                Esto genera frustración y pérdida de tiempo para los usuarios, ya que tienen que visitar múltiples locales para encontrar lo que necesitan.
            </p>
          </div>


          <div className="p-6 rounded-xl border">
            
            <CircleCheck className="shrink-0 md:w-230 md:h-15" />

            <h3 className="text-3xl font-semibold">La solución</h3>
            <h3 className="mt-6 text-2xl font-semibold">
                ofrece una plataforma que permite a los usuarios buscar productos en línea y ver su disponibilidad y precios en tiempo real en los locales cercanos.
            </h3>
            <p className="mt-6 text-1xl text-gray-600 text-texto-suave">
                Esto reduce la frustración y el tiempo perdido, ya que los usuarios pueden tomar decisiones informadas antes de visitar los locales.
            </p>
            <Button className="mt-6" variant="principal" type="button">
              Saber más
            </Button>
          </div>
        </div>





        {/* Encabezado de la sección */}
        <div className="text-center mb-12 mt-19 gap-4">
          <h2 className="text-3xl font-bold md:text-5xl">¿Como funciona?</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-xl border">
            
            <Search className="shrink-0 md:w-13 md:h-15" />

            <h3 className="text-3xl font-semibold">1. Buscar</h3>
            <p className="mt-6 text-1xl text-gray-600 text-texto-suave">
                encuentra lo que nesecitas de forma rapida y sencilla, sin perder tiempo en locales que no tienen lo que buscas
            </p>
          </div>


          <div className="p-6 rounded-xl border">
            
            <MapPinned className="shrink-0 md:w-13 md:h-15" />

            <h3 className="text-3xl font-semibold">2. Ver en el mapa</h3>
            <p className="mt-6 text-1xl text-gray-600 text-texto-suave">
                Ubica la tienda o el negocio en el mapa y visualiza su disponibilidad de productos y precios en tiempo real
            </p>
          </div>

          <div className="p-6 rounded-xl border">
            
            <div className="flex justify-between items-center mb-6">  
            <div className="p-3 rounded-xl">
            <Store className="shrink-0 md:w-13 md:h-15" />
            </div>
            <IconWalk className="shrink-0 md:w-13 md:h-15"/>
            </div>

            <h3 className="mt-2 text-3xl font-semibold">3. Ir a la tienda</h3>
            <p className="mt-2 text-1xl text-gray-600 text-texto-suave">
                encuentra lo que nesecitas de forma rapida y sencilla, sin perder tiempo en locales que no tienen lo que buscas
            </p>
          </div>

        </div>



      </div>
    </section>
  );
}