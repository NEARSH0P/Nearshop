import Hero from "@/components/landing/Hero";
import Navbar from "@/components/landing/Navbar";
import SeccionSolucionProblemaFuncion from "@/components/landing/seccion_Solucion_Problema_funcion";
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SeccionSolucionProblemaFuncion />
      </main>
    </>
  );
}
